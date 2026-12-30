import html from "./pickie.html?raw";
import adminHtml from "./admin.html?raw";
type Env = Cloudflare.Env & {DB:D1Database,BUCKET:R2Bucket,PICKIE_ADMIN_EMAIL?:string};
const json=(body:unknown,status=200)=>Response.json(body,{status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
const page=(body:string,status=200)=>new Response(body,{status,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin"}});
const day=()=>new Date(Date.now()+8*3600000).toISOString().slice(0,10);
const text=(v:unknown,max=80)=>typeof v==="string"?v.trim().slice(0,max):"";
const uuid=(s:string)=>/^[a-f0-9-]{36}$/i.test(s);
const validId=(s:string)=>/^[a-z0-9_-]{1,80}$/i.test(s);
const categories=new Set(["挂件","玩偶","包袋","配饰","家居","玩具","其他"]);
const kinds=new Set(["visit","buyer","seller","select","card_generated","download","copy","checked"]);
const isAdmin=(r:Request,e:Env)=>!!e.PICKIE_ADMIN_EMAIL && !!r.headers.get("oai-authenticated-user-id") && r.headers.get("oai-authenticated-user-email")?.toLowerCase()===e.PICKIE_ADMIN_EMAIL.trim().toLowerCase();
const sameOrigin=(r:Request)=>r.headers.get("origin")===new URL(r.url).origin || (!r.headers.get("origin")&&r.headers.get("sec-fetch-site")==="same-origin");
const all=async(db:D1Database,sql:string,...args:any[]) => (await db.prepare(sql).bind(...args).all()).results;
const err=(message:string,status=400)=>json({error:message},status);
async function readJson(r:Request,max:number) {
  const n=Number(r.headers.get("content-length")||0);if(n>max)throw new Error("too large");
  const raw=await r.text();if(raw.length>max)throw new Error("too large");return JSON.parse(raw);
}
function photoBytes(s:string){
  const m=s.match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/);
  if(!m||m[2].length>900000)return null;
  const bin=atob(m[2]);const bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));
  if(bytes.length<16)return null;
  const ok=m[1]==="jpeg"?bytes[0]===255&&bytes[1]===216&&bytes[2]===255:m[1]==="png"?bytes[0]===137&&bytes[1]===80&&bytes[2]===78&&bytes[3]===71:bin.startsWith("RIFF")&&bin.slice(8,12)==="WEBP";
  return ok?{bytes,mime:"image/"+m[1]}:null;
}
export async function pickie(request:Request,env:Env):Promise<Response|null>{
 const url=new URL(request.url),p=url.pathname,method=request.method,admin=isAdmin(request,env);
 if(p==="/"||p==="/index.html")return page(html);
 if(p==="/admin"||p==="/admin/"){
  if(!request.headers.get("oai-authenticated-user-id"))return Response.redirect(new URL("/signin-with-chatgpt?return_to=%2Fadmin",url),302);
  if(!admin)return page("<meta charset=utf-8><title>无权限</title><p>此后台只对 Pickie 管理员开放。</p><a href='/signout-with-chatgpt?return_to=%2Fadmin'>切换登录账号</a>",403);
  return page(adminHtml);
 }
 if(!p.startsWith("/api/"))return null;
 try{
  if(p.startsWith("/api/admin/")&&!admin)return err("管理员登录后可访问",403);
  if(method==="POST"&&!sameOrigin(request))return err("无效请求",403);
  if(p==="/api/catalog"&&method==="GET"){
   const rows=await all(env.DB,"SELECT id,type,target,name,category,series,price,photo FROM submissions WHERE status='approved' ORDER BY reviewed ASC");
   return json({items:rows});
  }
  if(p.startsWith("/api/image/")&&method==="GET"){
   const id=p.split("/").pop()||"";if(!uuid(id))return err("未找到",404);
   const row=await env.DB.prepare("SELECT photo,status FROM submissions WHERE id=?").bind(id).first<{photo:string,status:string}>();
   if(!row?.photo||(!admin&&row.status!=="approved"))return err("未找到",404);
   const obj=await env.BUCKET.get(row.photo);if(!obj)return err("未找到",404);
   return new Response(obj.body,{headers:{"Content-Type":obj.httpMetadata?.contentType||"image/jpeg","Cache-Control":row.status==="approved"?"public, max-age=3600":"private, no-store","X-Content-Type-Options":"nosniff"}});
  }
  if(p==="/api/event"&&method==="POST"){
   const b=await readJson(request,2500),visitor=text(b.visitor,36),kind=text(b.kind,30),id=text(b.id,36);
   if(!uuid(visitor)||!uuid(id)||!kinds.has(kind))return err("无效事件");
   const mode=b.mode==="seller"?"seller":"buyer",product=validId(text(b.product,80))?text(b.product,80):null,source=b.source==="xhs"?"xhs":"direct",d=day();
   const count=await env.DB.prepare("SELECT COUNT(*) AS n FROM events WHERE visitor=? AND day=?").bind(visitor,d).first<number>("n");
   if(Number(count)>=300)return json({ok:true});
   await env.DB.prepare("INSERT OR IGNORE INTO events(id,visitor,day,kind,mode,product,source,created) VALUES(?,?,?,?,?,?,?,?)").bind(id,visitor,d,kind,mode,product,source,Date.now()).run();
   return json({ok:true});
  }
  if(p==="/api/submit"&&method==="POST"){
   const b=await readJson(request,1100000),visitor=text(b.visitor,36),type=b.type==="correction"?"correction":"new",target=text(b.target,80)||null;
   const name=text(b.name,60),category=text(b.category,15),series=text(b.series,40),note=text(b.note,300);
   const price=b.price===""||b.price==null?null:Number(b.price);
   if(!uuid(visitor)||(type==="new"&&(!name||!categories.has(category)||!series))||(type==="correction"&&(!validId(target||"")||(category&&!categories.has(category))))||(price!==null&&(!Number.isInteger(price)||price<0||price>99999)))return err("请填写完整且有效的商品资料");
   if(!b.consent)return err("请确认图片和信息可以公开分享");
   let ph=null;if(b.photo){ph=photoBytes(b.photo);if(!ph)return err("图片格式或尺寸不合适，请重新上传");}
   if(type==="new"&&!ph)return err("新增商品请上传照片");
   if(type==="correction"&&!note&&!name&&!category&&!series&&price===null&&!ph)return err("填写一项需要纠正的信息即可");
   const n=await env.DB.prepare("SELECT COUNT(*) AS n FROM submissions WHERE visitor=? AND created>?").bind(visitor,Date.now()-86400000).first<number>("n");
   if(Number(n)>=15)return err("今天提交次数已达上限，请明天再试",429);
   const id=crypto.randomUUID(),key=ph?"contributions/"+id:null;
   if(ph&&key)await env.BUCKET.put(key,ph.bytes,{httpMetadata:{contentType:ph.mime}});
   try{await env.DB.prepare("INSERT INTO submissions(id,visitor,type,target,name,category,series,price,note,photo,status,created) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)").bind(id,visitor,type,target,name,category,series,price,note,key,"pending",Date.now()).run();}
   catch(e){if(key)await env.BUCKET.delete(key);throw e;}
   return json({ok:true,id});
  }
  if(p==="/api/admin/dashboard"&&method==="GET"){
   const db=env.DB,metrics=await all(db,"SELECT kind,COUNT(*) AS events,COUNT(DISTINCT visitor) AS visitors FROM events GROUP BY kind");
   const days=await all(db,"SELECT day,COUNT(DISTINCT CASE WHEN kind='visit' THEN visitor END) AS visitors,SUM(CASE WHEN kind='visit' THEN 1 ELSE 0 END) AS views,COUNT(DISTINCT CASE WHEN kind='select' THEN visitor END) AS selected,SUM(CASE WHEN kind='select' THEN 1 ELSE 0 END) AS selections,COUNT(DISTINCT CASE WHEN kind='card_generated' THEN visitor END) AS cards FROM events GROUP BY day ORDER BY day DESC LIMIT 30");
   const popular=await all(db,"SELECT product,mode,COUNT(*) AS selections,COUNT(DISTINCT visitor) AS visitors FROM events WHERE kind='select' AND product IS NOT NULL GROUP BY product,mode ORDER BY selections DESC LIMIT 30");
   const channels=await all(db,"SELECT source,COUNT(DISTINCT visitor) AS visitors FROM events WHERE kind='visit' GROUP BY source");
   const roles=await all(db,"SELECT mode,COUNT(DISTINCT visitor) AS visitors FROM events WHERE kind IN ('buyer','seller','select') GROUP BY mode");
   const queue=await all(db,"SELECT id,type,target,name,category,series,price,note,photo,status,created,reviewed FROM submissions ORDER BY CASE WHEN status='pending' THEN 0 ELSE 1 END,created DESC LIMIT 200");
   const submissionCounts=await all(db,"SELECT status,COUNT(*) AS n FROM submissions GROUP BY status");
   return json({metrics,days,popular,channels,roles,queue,submissionCounts});
  }
  if(p==="/api/admin/review"&&method==="POST"){
    const b=await readJson(request,2500),id=text(b.id,36),status=b.status;
    if(!uuid(id)||!["approved","rejected","pending"].includes(status))return err("无效审核操作");
    if(b.patch&&status==="approved"){
      const existing=await env.DB.prepare("SELECT type FROM submissions WHERE id=?").bind(id).first<{type:string}>();
      if(existing?.type!=="correction")return err("仅纠错支持编辑");
      const name=text(b.patch.name,60),category=text(b.patch.category,15),series=text(b.patch.series,40),price=b.patch.price===""||b.patch.price==null?null:Number(b.patch.price);
      if((category&&!categories.has(category))||(price!==null&&(!Number.isInteger(price)||price<0||price>99999)))return err("修改信息无效");
      await env.DB.prepare("UPDATE submissions SET status=?,reviewed=?,name=?,category=?,series=?,price=? WHERE id=?").bind(status,Date.now(),name,category,series,price,id).run();
    }else await env.DB.prepare("UPDATE submissions SET status=?,reviewed=? WHERE id=?").bind(status,Date.now(),id).run();
    return json({ok:true});
  }
  return err("未找到",404);
 }catch(e){console.error("Pickie API",p,e instanceof Error?e.message:"Unknown");return err("服务暂时不可用，请稍后再试",503);}
}
