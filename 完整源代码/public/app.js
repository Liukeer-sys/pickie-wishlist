'use strict';
const $=s=>document.querySelector(s), panel=$('#panel');
const paths={
 heart:'M20.5 5.6a5.4 5.4 0 0 0-7.7 0l-.8.9-.8-.9a5.4 5.4 0 0 0-7.7 7.7L12 21l8.5-7.7a5.4 5.4 0 0 0 0-7.7Z',
 bag:'M4 7h16l1 14H3L4 7Zm4 2V6a4 4 0 0 1 8 0v3',
 plus:'M12 5v14M5 12h14', minus:'M5 12h14', check:'m5 12 4 4L20 5',close:'m6 6 12 12M18 6 6 18',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
 camera:'M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
 copy:'M8 8h12v13H8ZM5 16H3V3h12v2', down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5'};
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
document.querySelectorAll('i').forEach(i=>i.innerHTML=icon(i.dataset.icon));
const samples=[
 ['玲娜贝儿春日公仔','毛绒','ffeef2',0,0,414],['星黛露花裙挂件','挂件','f1efff',418,0,414],['可琦安大脸包','包袋','fff3dc',836,0,416],
 ['达菲派对公仔','毛绒','e8f5ff',16,414,390],['冰雪奇缘音乐盒','家居','e8f4ff',432,413,389],['史迪奇双肩包','包袋','e9f6f0',828,407,398],
 ['可琦安蝴蝶结发箍','配饰','fff0df',0,832,418],['星黛露春日公仔','毛绒','f5eeff',422,802,432],['米奇波点餐盘','家居','ffefef',834,833,420]
].map(([name,cat,bg,x,y,w],i)=>({id:'S0'+(i+1),name,cat,bg:'#'+bg,x,y,w}));
const esc=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
function read(k,f){try{return JSON.parse(localStorage.getItem('pickie2.'+k))??f}catch{return f}}
function save(k,v){try{localStorage.setItem('pickie2.'+k,JSON.stringify(v));return true}catch{return false}}
let seller=read('seller',false),trial=false,filter='全部',timer,screen='',custom=read('custom',[]),state;
const key=()=> (seller?'seller':'buyer')+(trial?'.sample':'.real');
function reset(){state=read(key(),{items:{},note:''});if(!trial){let changed=false;for(const [oldId,newId] of Object.entries(catalogAliases)){const old=state.items[oldId];if(!old)continue;const prev=state.items[newId];state.items[newId]=prev?{n:Math.min(999,prev.n+old.n),done:!!(prev.done&&old.done)}:old;delete state.items[oldId];changed=true;}if(changed)save(key(),state);}filter='全部';$('#q').value='';openGroups.clear();render()}
const list=()=>trial?samples:[...custom,...catalog];
const find=id=>list().find(p=>p.id===id);
const entries=()=>Object.keys(state.items).map(find).filter(Boolean);
const count=()=>entries().reduce((a,p)=>a+state.items[p.id].n,0);
const label=()=>seller?'采购清单':'心愿单';
const openGroups=new Set();
const categoryOf=p=>p.cat==='毛绒'?'玩偶':p.cat;
const categoryOrder=['挂件','玩偶','包袋','配饰','家居','玩具','自选'];
const filters=()=>{const available=[...new Set(list().map(categoryOf))];return ['全部',...categoryOrder.filter(c=>available.includes(c)),...available.filter(c=>!categoryOrder.includes(c))]};
const groupOf=p=>p.mine?'自选':p.series||'其他款式';
const status=p=>p.unverified?'特卖待确认':p.reference?'系列参考 · 单款待核':p.reported?'当日清单':p.source?'当日实拍':'';
const needsCheck=p=>p.unverified||p.reference;
const shareName=p=>p.name;
function toast(msg){let t=$('#toast');(panel.open?panel:document.body).append(t);t.textContent=msg;clearTimeout(timer);timer=setTimeout(()=>t.textContent='',2200)}
function art(p,detailView=false){
 const square=!!(p.tilePhoto&&!detailView);
 if(square)p={...p,photo:p.tilePhoto,region:null};
 let style=p.w?'background-image:url(goods.png);background-size:'+125400/p.w+'%;background-position:'+p.x*100/(1254-p.w)+'% '+p.y*100/(1254-p.w)+'%':'';
 return '<span class="photo '+(square?'full-photo':p.productSource?'clean-photo':'')+'" style="--bg:'+(p.bg||'#eef3ff')+'">'+(p.w?'<span class="art" style="'+style+'"></span>':p.photo?photoMarkup(p):'<span class="plain">✦</span>')+'</span>'
}
function photoMarkup(p){
 if(!p.region)return '<img class="art custom" style="object-fit:contain" alt="" loading="lazy" decoding="async" src="'+esc(p.photo)+'">';
 let [x,y,w,h]=p.region;
 return '<span class="crop" style="aspect-ratio:'+(.75*w/h)+'"><img alt="" src="'+esc(p.photo)+'" style="width:'+100/w+'%;height:'+100/h+'%;left:'+(-100*x/w)+'%;top:'+(-100*y/h)+'%"></span>'
}
const meta=p=>'<span class="meta">'+(p.mine?'本机添加':'<b>'+esc(p.id)+'</b>')+' · '+esc(categoryOf(p))+(p.price!=null?' · 约 HK$'+esc(p.price):p.source||p.productSource?' · 价格待核':'')+'</span>';
const statusMarkup=p=>status(p)?'<span class="product-status '+(needsCheck(p)?'pending':'observed')+'">'+esc(status(p))+'</span>':'';
function render(){
 document.querySelectorAll('nav button').forEach(b=>{let active=b.dataset.act===(seller?'seller':'buyer');b.classList.toggle('active',active);b.setAttribute('aria-pressed',active)});
 $('#suffix').textContent=label();$('#tag').textContent=seller?'记录需要买的款，买齐一样勾一样。':'挑选喜欢的款式，生成心愿卡。';
 $('.titles h2').textContent=trial?'示例图鉴':'商品图鉴';
 $('.add').hidden=trial;$('.tools').hidden=!list().length;
 $('#info').innerHTML=trial?'<span class="trial">示例插画 · 非本场商品</span><button data-act="trial">退出示例</button>':'';
 let cats=filters();
 if(!cats.includes(filter))filter='全部';
 $('#filters').innerHTML=cats.map((c,i)=>'<button data-act="filter" data-id="'+i+'" class="'+(filter===c?'active':'')+'">'+esc(c)+'</button>').join('');
 grid();dock()
}
function quantityMarkup(p){
 const n=state.items[p.id]?.n||0, hidden=n?'':' hidden';
 return '<div class="quantity-control'+(n?' has-quantity':'')+'" role="group" aria-label="'+esc(p.name)+' 数量"><button class="qty-minus" data-act="catalog-minus" data-id="'+esc(p.id)+'" aria-label="减少'+esc(p.name)+'"'+hidden+'>'+icon('minus')+'</button><span class="qty-number" aria-live="polite"'+hidden+'>'+n+'</span><button class="qty-plus" data-act="catalog-plus" data-id="'+esc(p.id)+'" aria-label="增加'+esc(p.name)+'">'+icon('plus')+'</button></div>';
}
function itemMarkup(p){
 return '<article class="item"><button class="details" data-act="detail" data-id="'+esc(p.id)+'">'+art(p)+'<span class="name">'+esc(p.name)+'</span></button>'+quantityMarkup(p)+'</article>';
}
function changeCatalogQuantity(p,delta,control){
 const previous=state.items[p.id]?.n||0, n=Math.max(0,Math.min(999,previous+delta));
 if(n===previous){if(n===999)toast('每款最多记录 999 件');return}
 if(n===0)delete state.items[p.id];else state.items[p.id]={n,done:delta>0?false:!!state.items[p.id]?.done};
 if(delta>0&&typeof track==="function")track("select",p.id);
 control.classList.toggle('has-quantity',n>0);
 const minus=control.querySelector('.qty-minus'),number=control.querySelector('.qty-number');
 if(n===0&&document.activeElement===minus)control.querySelector('.qty-plus').focus();
 minus.hidden=number.hidden=n===0;
 number.textContent=n;
 dock();
 if(!save(key(),state))toast('浏览器空间不足，刷新后可能丢失');
}
const itemsMarkup=items=>'<div class="product-grid">'+items.map(itemMarkup).join('')+'</div>';
function seriesMarkup(cat,series,items){
 let group=cat+' / '+series,expanded=openGroups.has(group),id='series-'+encodeURIComponent(group);
 return '<section class="series-block'+(expanded?' expanded':'')+'"><button class="series-toggle" data-act="series" data-id="'+esc(group)+'" aria-expanded="'+expanded+'" aria-controls="'+id+'"><span class="series-heading"><strong>'+esc(series)+'</strong></span><span class="series-preview" aria-hidden="true">'+items.map(p=>'<span class="preview-sticker" data-preview-id="'+esc(p.id)+'">'+art(p)+'</span>').join('')+'</span><span class="series-chevron" aria-hidden="true"></span></button><div class="series-content" id="'+id+'"'+(expanded?'':' hidden')+'>'+itemsMarkup(items)+'</div></section>';
}
function grid(){
 previewObserver?.disconnect();
 const q=$('#q').value.trim().toLowerCase();
 const matching=list().filter(p=>(filter==='全部'||categoryOf(p)===filter)&&(p.id+p.name+p.cat+categoryOf(p)+(p.series||'')).toLowerCase().includes(q));
 if(!list().length){
 $('#grid').innerHTML='<div class="blank"><div class="pile">'+art(samples[0])+art(samples[1])+art(samples[3])+'</div><h3>本场图鉴，等上新啦</h3><p>有商品截图？可以先把想买的款式<br>加进自己的'+label()+'。</p><button class="primary" data-act="new">'+icon('plus')+'添加第一款</button><small>想先体验？ <button class="link" data-act="trial">试用示例图鉴</button></small></div>';return;
 }
 if(!matching.length){$('#grid').innerHTML='<div class="empty">没找到这个款式<button data-act="reset">查看全部</button></div>';return}
 if(q||trial){$('#grid').innerHTML=itemsMarkup(matching);return}
 const categories=filters().slice(1).filter(c=>matching.some(p=>categoryOf(p)===c));
 $('#grid').innerHTML=categories.map(cat=>{
   const within=matching.filter(p=>categoryOf(p)===cat);
   const series=[...new Set(within.map(groupOf))].filter(g=>g!=='其他款式'&&g!=='自选');
   const other=within.filter(p=>!series.includes(groupOf(p)));
   return '<section class="catalog-category">'+'<h3 class="category-heading">'+esc(cat)+'</h3>'+
   series.map(g=>seriesMarkup(cat,g,within.filter(p=>groupOf(p)===g))).join('')+
   (other.length?(series.length?'<h4 class="category-subheading">其他款式</h4>':'')+itemsMarkup(other):'')+'</section>';
 }).join('');
 observePreviews();
}
function dock(){
 $('#dock').innerHTML='<button data-act="list">'+icon(seller?'bag':'heart')+(trial?'示例':'我的')+label()+' <b>'+count()+'</b></button>'
}
function show(which,title,body,keep=false){
 const scroll=keep?panel.scrollTop:0;screen=which;panel.dataset.screen=which;let t=$('#toast');document.body.append(t);t.textContent='';
 panel.innerHTML='<div class="head"><h2 id="title">'+title+'</h2><button class="close" aria-label="关闭" data-act="close">'+icon('close')+'</button></div><div class="body">'+body+'</div>';
 if(!panel.open)panel.showModal();panel.scrollTop=scroll;
}
function update(){render();if(!save(key(),state))toast('浏览器空间不足，刷新后可能丢失')}
function detail(p){
 const official='https://www.hongkongdisneyland.com/merch-stock/';
 const link=(url,label)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
 const price=p.originalPrice!=null?'HK$'+p.originalPrice:'暂未查到';
 const priceMarkup=p.originalPriceSource?link(p.originalPriceSource,esc(price)):esc(price);
 const source=p.productSource||p.source;
 show('detail',esc(p.name),'<div class="product-detail">'+art(p,true)+
   (!p.mine&&!trial?'<div class="detail-price"><span>原价</span><strong>'+priceMarkup+'</strong></div>'+(p.communityPrice!=null?'<div class="detail-price"><span>现场价（用户提供）</span><strong>HK$'+esc(p.communityPrice)+'</strong></div>':'')+'<div class="detail-links">'+link(official,'港迪官网')+(source?link(source,p.productSource?'商品图来源':'现场图来源'):'')+(p.sourceName?.includes('云尼娜雪糕')&&p.source&&p.productSource?link(p.source,'特卖图鉴 · 云尼娜雪糕'):'')+'</div>':'')+
   (!p.mine&&!trial?'<button class="link detail-correction" data-act="correct" data-id="'+esc(p.id)+'">纠正商品信息</button>':'')+(p.mine?'<button data-act="delete" data-id="'+esc(p.id)+'" class="danger">删除本机款式</button>':'')+'</div>');
}
function basket(keep=false){
 const all=entries(),n=count(),done=all.reduce((a,p)=>a+(state.items[p.id].done?state.items[p.id].n:0),0);
 const noteOpen=!!state.note||!!(keep&&panel.querySelector('.basket-note[open]'));
 const focused=keep&&document.activeElement?.closest('[data-act][data-id]');
 const focusAct=focused?.dataset?.act,focusId=focused?.dataset?.id;
 const cards=all.map(p=>{
   const {n,done}=state.items[p.id],isDone=seller&&done,id=esc(p.id);
   return '<article class="basket-item'+(isDone?' is-done':'')+'"><div class="basket-picture">'+art(p)+
   (seller?'<button class="basket-check" data-act="check" data-id="'+id+'" aria-label="'+(isDone?'取消已买齐':'标记已买齐')+esc(p.name)+'" aria-pressed="'+!!isDone+'"><span class="tick">'+(isDone?icon('check'):'')+'</span>'+(isDone?'<span>已买</span>':'')+'</button>':'')+
   '</div><strong class="basket-name">'+esc(p.name)+'</strong><div class="basket-counter" role="group" aria-label="'+esc(p.name)+' 数量"><button data-act="minus" aria-label="减少'+esc(p.name)+'" data-id="'+id+'">'+icon('minus')+'</button><b aria-live="polite">'+n+'</b><button data-act="plus" aria-label="增加'+esc(p.name)+'" data-id="'+id+'">'+icon('plus')+'</button></div></article>';
 }).join('');
 const summary='<div class="basket-summary"><span>'+all.length+' 款 · '+n+' 件</span>'+(seller?'<strong class="basket-done">已买 '+done+' / '+n+' 件</strong>':'')+'</div>'+
 (seller?'<div class="basket-progress" role="progressbar" aria-label="采购进度" aria-valuemin="0" aria-valuemax="'+n+'" aria-valuenow="'+done+'"><span style="width:'+done*100/n+'%"></span></div>':'');
 show('list',(trial?'示例':'我的')+label(),!n?'<div class="empty">还没有选中商品<button data-act="close">继续挑选</button></div>':
 summary+'<div class="basket-grid">'+cards+'</div>'+
 '<details class="basket-note"'+(noteOpen?' open':'')+'><summary>添加备注 <span>选填</span></summary><textarea id="note" aria-label="'+(seller?'采购备注':'心愿卡备注')+'" rows="2" maxlength="'+(seller?300:48)+'" placeholder="'+(seller?'需要留意的事项':'给代购的留言')+'">'+esc(state.note)+'</textarea></details>'+
 (seller&&done?'<button class="basket-clear" data-act="clear">清理已买款式</button>':'')+
 '<div class="basket-actions"><button class="secondary" data-act="copy">'+icon('copy')+(seller?'复制清单':'复制留言')+'</button><button class="primary" data-act="'+(seller?'close':'card')+'">'+(seller?'继续挑选':'生成心愿卡')+'</button></div>',keep);
 if(n)$('#note').oninput=e=>{state.note=e.target.value;if(!save(key(),state))toast('备注保存失败，请检查浏览器空间')};
 if(focusAct&&focusId){const el=Array.from(panel.querySelectorAll('[data-act][data-id]')).find(b=>b.dataset.act===focusAct&&b.dataset.id===focusId);el?.focus({preventScroll:true})}
}
function addForm(){
 show('new','补充款式','<form id="new"><label class="upload"><input type="file" accept="image/*" id="pic"><span id="prev">'+icon('camera')+'选择商品截图或照片（选填）</span></label><label class="field">商品名称<input maxlength="24" required id="pname" placeholder="如 玲娜贝儿粉色挂件"></label><p>仅保存在本机，图片会显示在心愿卡上。请先裁掉聊天记录等私人信息。</p><button class="primary" id="submit">添加到'+label()+'</button></form>');
 let photo='';
 $('#pic').onchange=async e=>{
 let file=e.target.files[0];if(!file)return;
 const submit=$('#submit'),prev=$('#prev');submit.disabled=true;
 let url=URL.createObjectURL(file);
 try{let im=await img(url),c=document.createElement('canvas'),scale=Math.min(1,640/Math.max(im.width,im.height));
 c.width=im.width*scale;c.height=im.height*scale;let g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);photo=c.toDataURL('image/jpeg',.81);prev.innerHTML='<img alt="预览" src="'+photo+'">'}
 catch{toast('图片无法打开，请选 JPG 或 PNG')}finally{URL.revokeObjectURL(url);submit.disabled=false}
 };
 $('#new').onsubmit=e=>{
 e.preventDefault();let name=$('#pname').value.trim();if(!name)return toast('请填写商品名称');
 let p={id:'P'+Date.now(),cat:'自选',mine:true,name,photo},arr=[p,...custom];
 if(!save('custom',arr))return toast('浏览器空间不足，请删去旧图或只填名称');
 custom=arr;state.items[p.id]={n:1};filter='全部';$('#q').value='';panel.close();update();toast('已加入'+label())
 }
}
function img(src){return new Promise((resolve,reject)=>{let i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=src})}

// Generate a white-edged paper sticker from the exact source photograph.
// Border-connected neutral backgrounds are removed; busy photos are preserved as photo stickers.
function stickerCanvas(source,region,maxSize=700){
 const [a,b,c,d]=region||[0,0,1,1],sw=source.width*c,sh=source.height*d;
 const scale=Math.min(1,maxSize/Math.max(sw,sh)),w=Math.max(1,Math.round(sw*scale)),h=Math.max(1,Math.round(sh*scale));
 const base=document.createElement('canvas');base.width=w;base.height=h;
 const ctx=base.getContext('2d',{willReadFrequently:true});ctx.drawImage(source,source.width*a,source.height*b,sw,sh,0,0,w,h);
 const im=ctx.getImageData(0,0,w,h),v=im.data,total=w*h;
 let light=0,edges=0;
 function pale(i){let p=i*4,lo=Math.min(v[p],v[p+1],v[p+2]),hi=Math.max(v[p],v[p+1],v[p+2]);return v[p+3]<12||(lo>=232&&hi-lo<=24)}
 for(let x=0;x<w;x++){edges+=2;light+=Number(pale(x))+Number(pale((h-1)*w+x))}
 for(let y=1;y<h-1;y++){edges+=2;light+=Number(pale(y*w))+Number(pale(y*w+w-1))}
 let result=base,cut=false;
 if(light>edges*.66){
   const seen=new Uint8Array(total),queue=new Int32Array(total);let n=0,head=0;
   function add(i){if(i>=0&&i<total&&!seen[i]&&pale(i)){seen[i]=1;queue[n++]=i}}
   for(let x=0;x<w;x++){add(x);add((h-1)*w+x)}
   for(let y=0;y<h;y++){add(y*w);add(y*w+w-1)}
   while(head<n){let i=queue[head++];if(i%w>0)add(i-1);if(i%w<w-1)add(i+1);if(i>=w)add(i-w);if(i<total-w)add(i+w)}
   let l=w,t=h,r=-1,bot=-1,count=0;
   for(let i=0;i<total;i++){if(seen[i]||v[i*4+3]<12)continue;let x=i%w,y=(i/w)|0;l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);bot=Math.max(bot,y);count++}
   // A rectangular retained region usually means the source is an in-store photo on white padding.
   const area=(r-l+1)*(bot-t+1),fill=area>0?count/area:1;
   if(n>total*.10&&count>total*.009&&area>0){
     if(fill<.90){for(let i=0;i<total;i++)if(seen[i])v[i*4+3]=0;ctx.putImageData(im,0,0)}
     const trimmed=document.createElement('canvas');
     trimmed.width=r-l+1;trimmed.height=bot-t+1;
     trimmed.getContext('2d').drawImage(base,l,t,trimmed.width,trimmed.height,0,0,trimmed.width,trimmed.height);
     result=trimmed;cut=fill<.90;
   }
 }
 if(!cut){
   // Keep the exact in-store photo rather than erase the merchandise along with its busy background.
   const clip=document.createElement('canvas');clip.width=result.width;clip.height=result.height;
   const k=clip.getContext('2d');k.beginPath();k.roundRect(0,0,clip.width,clip.height,Math.min(clip.width/2,clip.height/2,Math.max(7,Math.min(clip.width,clip.height)*.045)));k.clip();k.drawImage(result,0,0);result=clip;
 }
 const pad=Math.max(7,Math.round(Math.max(result.width,result.height)*.025)),st=document.createElement('canvas');
 st.width=result.width+pad*2+4;st.height=result.height+pad*2+4;
 const sg=st.getContext('2d'),mask=document.createElement('canvas');mask.width=result.width;mask.height=result.height;
 const mg=mask.getContext('2d');mg.drawImage(result,0,0);mg.globalCompositeOperation='source-in';mg.fillStyle='#fff';mg.fillRect(0,0,mask.width,mask.height);
 const offset=pad+2;sg.drawImage(mask,offset,offset);
 for(let a=0;a<32;a++){let ang=a*Math.PI/16;sg.drawImage(mask,offset+Math.cos(ang)*pad,offset+Math.sin(ang)*pad)}
 sg.drawImage(result,offset,offset);return st;
}
// Reuse the wish-card paper cutout treatment for every collapsed collection.
const previewCache=new Map(),previewQueue=[];
let previewActive=0;
const previewObserver=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){previewObserver.unobserve(e.target);previewQueue.push(e.target)}
 drainPreviews();
},{rootMargin:'160px'}):null;
function observePreviews(){
 document.querySelectorAll('.preview-sticker').forEach(el=>{
   if(previewObserver)previewObserver.observe(el);else previewQueue.push(el);
 });
 if(!previewObserver)drainPreviews();
}
function drainPreviews(){
 while(previewActive<6&&previewQueue.length){
   const el=previewQueue.shift();
   if(!el.isConnected)continue;
   const p=find(el.dataset.previewId);
   if(!p?.photo&&!p?.w)continue;
   const src=p.w?'goods.png':p.tilePhoto||p.photo,region=p.tilePhoto?null:p.region;
   const key=JSON.stringify([src,region,p.x,p.y,p.w]);
   let task=previewCache.get(key);
   if(!task){
     task=img(src).then(source=>stickerCanvas(source,p.w?[p.x/source.width,p.y/source.height,p.w/source.width,p.w/source.height]:region,240).toDataURL('image/png'));
     previewCache.set(key,task);
     task.catch(()=>previewCache.delete(key));
   }
   previewActive++;
   task.then(url=>{
     if(!el.isConnected)return;
     const sticker=document.createElement('img');
     sticker.className='series-sticker-image';sticker.alt='';sticker.src=url;
     el.replaceChildren(sticker);
   }).catch(()=>{}).finally(()=>{previewActive--;drainPreviews()});
 }
}
async function card(){
 const all=entries(),note=state.note.trim(),pages=Math.ceil(all.length/6);
 const canShareImages=typeof File==='function'&&typeof navigator.share==='function'&&typeof navigator.canShare==='function';
 show('card','我的心愿卡','<p>正在排版…</p>');
 try{
 const sheet=trial?await img('goods.png'):null;let out='';
 const stickerCache=new Map();
 for(let page=0;page<pages;page++){
 const c=document.createElement('canvas');c.width=1080;c.height=1440;const g=c.getContext('2d');
 function rect(x,y,w,h,r,color){g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 function text(s,x,y,size,color='#32466f',weight=600,align='left',max=1000){g.fillStyle=color;g.font=weight+' '+size+'px "PingFang SC","Microsoft YaHei",sans-serif';g.textAlign=align;g.fillText(s,x,y,max)}
 function star(x,y,r,color){g.fillStyle=color;g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x+r*.15,y-r*.15,x+r,y);g.quadraticCurveTo(x+r*.15,y+r*.15,x,y+r);g.quadraticCurveTo(x-r*.15,y+r*.15,x-r,y);g.quadraticCurveTo(x-r*.15,y-r*.15,x,y-r);g.fill()}
 function heart(x,y,size,color){g.save();g.translate(x,y);g.scale(size/32,size/32);g.beginPath();g.moveTo(0,9);g.bezierCurveTo(-30,-10,-12,-26,0,-12);g.bezierCurveTo(12,-26,30,-10,0,9);g.fillStyle=color;g.fill();g.restore()}
 function noteLines(s,x,y,max){let line='',lines=[];g.font='500 28px "PingFang SC",sans-serif';for(const ch of s.replace(/\s+/g,' ')){if(g.measureText(line+ch).width>max){lines.push(line);line=''}line+=ch}if(line)lines.push(line);lines.slice(0,2).forEach((l,i)=>text(l,x,y+i*36,28,'#67749a',500,'left',max))}
 // A soft stationery sheet, with delicate dot pattern and pastel sticker accents.
 const paper=g.createLinearGradient(0,0,1080,1440);paper.addColorStop(0,'#fff6ec');paper.addColorStop(.52,'#fffaf3');paper.addColorStop(1,'#f5effb');g.fillStyle=paper;g.fillRect(0,0,1080,1440);
 g.fillStyle='#a6a9ce20';for(let y=24;y<1440;y+=28)for(let x=24;x<1080;x+=28){g.beginPath();g.arc(x,y,1.35,0,Math.PI*2);g.fill()}
 rect(40,38,1000,1364,44,'#ffffff36');g.lineWidth=2.5;g.strokeStyle='#e2dbee';g.beginPath();g.roundRect(40,38,1000,1364,44);g.stroke();
 // Handwritten-inspired masthead; keep the title, count and nothing redundant.
 text('Pickie',77,115,51,'#536dc2',750);star(253,86,13,'#efbd65');
 text(trial?'示例心愿卡':'港迪特卖心愿卡',75,182,64,'#344d90',800);

 if(pages>1)text((page+1)+' / '+pages,1000,231,26,'#8a8db1',600,'right');
 heart(925,128,88,'#f1afbf');star(982,77,16,'#e8b864');star(859,76,11,'#b3b3e8');star(982,174,11,'#b3b3e8');
 const slice=all.slice(page*6,page*6+6),cols=slice.length===1?1:2,rows=Math.ceil(slice.length/cols);
 const left=84,gridWidth=912,gapX=28,cellW=(gridWidth-gapX*(cols-1))/cols,gapY=16,top=276,bottom=note?1234:1370,cellH=(bottom-top-gapY*(rows-1))/rows;
 for(let j=0;j<slice.length;j++){
   const p=slice[j],q=state.items[p.id].n,row=Math.floor(j/cols),col=j%cols,lastAlone=cols===2&&slice.length%2===1&&j===slice.length-1;
   const x=lastAlone?(1080-cellW)/2:left+col*(cellW+gapX),y=top+row*(cellH+gapY);
   let sticker=stickerCache.get(p.id);
   if(!sticker){
      const source=p.w?sheet:p.photo?await img(p.photo):null;
      if(source){sticker=stickerCanvas(source,p.w?[p.x/source.width,p.y/source.height,p.w/source.width,p.w/source.height]:p.region);stickerCache.set(p.id,sticker)}
   }
   const nameSize=rows===3?30:37,labelH=rows===3?45:56,spaceH=cellH-labelH,centerX=x+cellW/2,centerY=y+spaceH*.51;
   // Overlap identical sticker silhouettes, like a small stack of die-cut paper ephemera.
   const layers=Math.min(q,8),spread=layers===1?0:Math.min(cellW*.30,50*(layers-1)),rise=layers===1?0:Math.min(20,5*(layers-1));
   if(sticker){
     const fitW=cellW*.88-spread,fitH=spaceH*.85-rise,fit=Math.min(fitW/sticker.width,fitH/sticker.height),dw=sticker.width*fit,dh=sticker.height*fit;
     for(let k=0;k<layers;k++){
       const pos=layers===1?0:k/(layers-1),dx=layers===1?0:(pos-.5)*spread,dy=layers===1?0:(1-pos)*-rise+rise*.4;
       const tilt=layers===1?(j%2?-.052:.052):(pos-.5)*.39;
       g.save();g.translate(centerX+dx,centerY+dy);g.rotate(tilt);g.shadowColor='rgba(71,66,105,.20)';g.shadowBlur=11;g.shadowOffsetY=7;g.shadowOffsetX=1;
       g.drawImage(sticker,-dw/2,-dh/2,dw,dh);g.restore();
     }
   }else{star(centerX,centerY,Math.min(90,spaceH*.27),'#bec9ef')}
   const qText='×'+q;g.font='750 '+(rows===3?35:42)+'px "PingFang SC",sans-serif';const badgeW=Math.max(78,g.measureText(qText).width+28),bx=x+cellW-badgeW-9,by=y+spaceH-59;
   g.save();g.translate(bx+badgeW/2,by+25);g.rotate(j%2?.06:-.06);g.shadowColor='#9b82ab23';g.shadowBlur=5;g.shadowOffsetY=3;rect(-badgeW/2,-25,badgeW,50,22,j%2?'#f7d6e2':'#dce6fc');g.shadowColor='transparent';text(qText,0,15,rows===3?35:40,'#5168ad',750,'center');g.restore();
   text(p.name,centerX,y+cellH-12,nameSize,'#3b4d77',650,'center',cellW-6);
   if(j%2===0)star(x+20,y+spaceH*.77,8,'#e6b76e');else heart(x+25,y+spaceH*.19,29,'#efbccb');
 }
 if(note){rect(80,1250,920,102,24,'#f1eafa');noteLines(note,106,1290,865)}
 const pageLabel=pages===1?'图片':'第 '+(page+1)+' 张';
 const saveButton=canShareImages?'<button type="button" class="primary" data-act="save-card" data-id="'+page+'">保存'+pageLabel+'</button>':'';
 const downloadLabel=canShareImages?'下载 PNG':'下载'+pageLabel;
 out+='<div class="wish-actions">'+saveButton+'<button type="button" class="'+(canShareImages?'secondary':'primary')+'" data-act="download" data-id="'+page+'" aria-label="下载心愿卡第'+(page+1)+'张">'+icon('down')+downloadLabel+'</button></div>'+
 '<div class="wish-sheet"><img alt="心愿卡第'+(page+1)+'张" class="card" src="'+c.toDataURL('image/png')+'"></div>';
 }
 if(screen==='card'&&panel.open){
   const saveAll=canShareImages&&pages>1?'<div class="wish-actions"><button type="button" class="primary" data-act="save-card" data-id="all">保存全部图片</button></div>':'';
   const hint=canShareImages?'<p class="wish-save-hint">在系统菜单里选择「存储图像」或「保存图片」，也可长按图片保存。</p>':
     '<p class="wish-save-hint wish-touch-tip">在手机上也可长按图片保存到相册。</p>';
   show('card','我的心愿卡',saveAll+hint+out+'<button class="link wish-back" data-act="list">返回修改</button>');
   if(typeof track==='function')track('card_generated');
 }
 }catch(e){console.error(e);if(screen==='card'&&panel.open){basket();toast('出图失败，请重试或复制留言')}}
}
const wishCardFilename=page=>'Pickie-心愿卡-'+(page+1)+'.png';
function downloadWishCard(image,page){
 if(!image)return;
 const link=document.createElement('a');
 link.href=image.src;
 link.download=wishCardFilename(page);
 document.body.append(link);
 link.click();
 link.remove();
 if(typeof track==='function')track('download');
}
async function saveWishCards(id){
 const images=Array.from(panel.querySelectorAll('.wish-sheet .card'));
 const pages=id==='all'?images.map((_,page)=>page):[Number(id)];
 if(!pages.length||pages.some(page=>!images[page]))return;
 try{
   const files=pages.map(page=>{
     const png=images[page].src;
     const bytes=Uint8Array.from(atob(png.slice(png.indexOf(',')+1)),char=>char.charCodeAt(0));
     return new File([bytes],wishCardFilename(page),{type:'image/png'});
   });
   const shareData={files};
   // Keep this call in the original click so the browser can open its system menu.
   if(navigator.canShare(shareData)){await navigator.share(shareData);return;}
   if(pages.length===1){downloadWishCard(images[pages[0]],pages[0]);return;}
 }catch(error){
   if(error.name==='AbortError')return;
 }
 if(screen==='card'&&panel.open)toast('可逐张点「下载 PNG」，或长按图片保存');
}
function copyText(){
 let text=(trial?'【示例】':'')+(seller?'港迪特卖采购清单':'港迪特卖想找以下款式，麻烦帮忙看看，谢谢！')+'\n'+entries().map(p=>(seller?(state.items[p.id].done?'☑ ':'☐ '):'')+shareName(p)+' ×'+state.items[p.id].n).join('\n')+(state.note.trim()?'\n备注：'+state.note.trim():'');
 const fallback=()=>{show('copy','长按复制','<textarea class="share" readonly>'+esc(text)+'</textarea><div class="actions"><button class="secondary" data-act="list">返回清单</button></div>');$('.share').select()};
 if(navigator.clipboard?.writeText)navigator.clipboard.writeText(text).then(()=>toast('已复制')).catch(fallback);else fallback()
}
$('#q').oninput=grid;
panel.addEventListener('click',e=>{if(e.target===panel){let a=panel.getBoundingClientRect();if(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom)panel.close()}});
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-act]');if(!b)return;
 let {act,id}=b.dataset,p=find(id),it=state.items[id];
 if(act==='seller'||act==='buyer'){seller=act==='seller';save('seller',seller);reset();if(typeof track==='function')track(act)}
 if(act==='trial'){trial=!trial;reset()}
 if(act==='reset'){filter='全部';$('#q').value='';render()}
 if(act==='filter'){filter=filters()[Number(id)];render();$('#filters .active').scrollIntoView({block:'nearest',inline:'nearest'})}
 if(act==='series'){
   const expanded=!openGroups.has(id);
   if(expanded)openGroups.add(id);else openGroups.delete(id);
   b.setAttribute('aria-expanded',String(expanded));
   b.closest('.series-block').classList.toggle('expanded',expanded);
   document.getElementById(b.getAttribute('aria-controls')).hidden=!expanded;
 }
 if(act==='catalog-plus'||act==='catalog-minus'){if(p)changeCatalogQuantity(p,act==='catalog-plus'?1:-1,b.closest('.quantity-control'));return}
 if(act==='new')addForm();
 if(act==='close')panel.close();
 if(act==='list')basket();
 if(act==='detail')detail(p);
 if(act==='copy'){if(typeof track==='function')track('copy');copyText();}
 if(act==='card')card();
 if(act==='save-card'){void saveWishCards(id);return}
 if(act==='download'){const page=Number(id);downloadWishCard(panel.querySelectorAll('.wish-sheet .card')[page],page);return}
 if(act==='pick'){
 if(it&&seller)return basket();
 if(it&&it.n>1)return basket();
 if(it)delete state.items[id];else state.items[id]={n:1};
 if(panel.open)panel.close();update();toast(it?'已从心愿单移除':'已加入'+label())
 }
 if(['plus','minus','check'].includes(act)){
 if(act==='check'){it.done=!it.done;if(it.done&&typeof track==='function')track('checked',id);}
 else {if(act==='plus'&&it.n>=999)return toast('每款最多记录 999 件');it.n+=act==='plus'?1:-1;if(act==='plus'&&typeof track==='function')track('select',id);if(act==='plus')it.done=false;if(it.n===0)delete state.items[id]}
 update();basket(true)
 }
 if(act==='clear')show('clear','清理已买款式','<p>从采购清单中移除已经勾选的款式？</p><div class="actions"><button class="secondary" data-act="list">取消</button><button class="primary" data-act="cleared">确认清理</button></div>');
 if(act==='cleared'){entries().forEach(p=>{if(state.items[p.id].done)delete state.items[p.id]});update();basket()}
 if(act==='delete')show('delete','删除本机款式','<p>这会同时从本机的心愿单和采购清单中移除「'+esc(p.name)+'」。</p><div class="actions"><button class="secondary" data-act="close">取消</button><button class="primary" data-act="deleted" data-id="'+id+'">确认删除</button></div>');
 if(act==='deleted'&&p?.mine){
 custom=custom.filter(x=>x.id!==id);save('custom',custom);delete state.items[id];
 let other=(seller?'buyer':'seller')+'.real',o=read(other,{items:{},note:''});delete o.items[id];save(other,o);panel.close();update()
 }
});
reset();
