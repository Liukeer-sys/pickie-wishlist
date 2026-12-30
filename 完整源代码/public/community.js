/* Community submissions and anonymous, first-party analytics. */
let visitorId;
try{visitorId=localStorage.getItem('pickie.visitor');if(!visitorId){visitorId=crypto.randomUUID();localStorage.setItem('pickie.visitor',visitorId)}}catch{visitorId=crypto.randomUUID()}
let analyticsDisabled=false;
try{analyticsDisabled=localStorage.getItem('pickie.noAnalytics')==='1'}catch{}
let campaign='direct';
try{if(new URLSearchParams(location.search).get('from')==='xhs')sessionStorage.setItem('pickie.from','xhs');campaign=sessionStorage.getItem('pickie.from')==='xhs'?'xhs':'direct'}catch{}
function track(kind,product){
 if(analyticsDisabled||trial)return;
 const payload=JSON.stringify({id:crypto.randomUUID(),visitor:visitorId,kind,mode:seller?'seller':'buyer',product,source:campaign});
 fetch('/api/event',{method:'POST',headers:{'Content-Type':'application/json'},body:payload,keepalive:true}).catch(()=>{});
}
async function loadCommunity(){
 try{
  const r=await fetch('/api/catalog',{cache:'no-store'});if(!r.ok)return;
  const {items}=await r.json();if(!Array.isArray(items))return;
  for(const x of items){
   const photo=x.photo?'/api/image/'+x.id:null;
   if(x.type==='new'){
    const id='U'+x.id;if(catalog.some(p=>p.id===id))continue;
    catalog.push({id,name:x.name,cat:x.category,series:x.series,photo,tilePhoto:photo,bg:'#fff',community:true,communityPrice:x.price});
   }else if(x.type==='correction'){
    const p=catalog.find(p=>p.id===x.target);if(!p)continue;
    p.name=x.name||p.name;p.cat=x.category||p.cat;p.series=x.series||p.series;
    if(x.price!=null)p.communityPrice=x.price;
    if(photo){p.photo=photo;p.tilePhoto=photo;p.region=null;p.productSource=null;p.source=null;p.community=true;}
   }
  }
  render();
 }catch{}
}
function communityForm(){
 const options=catalog.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>').join('');
 const cats=['挂件','玩偶','包袋','配饰','家居','玩具','其他'].map(c=>'<option>'+c+'</option>').join('');
 show('community','一起补全图鉴','<form id="community-form" class="community-form"><p class="community-intro">去过现场、发现遗漏或信息有误？欢迎分享，审核通过后就能帮助其他买家。</p><div class="community-kind"><label><input type="radio" name="kind" value="new" checked> 补充商品</label><label><input type="radio" name="kind" value="correction"> 纠正已有商品</label></div><label class="field" id="target-wrap" hidden>要纠正的款式<select id="target"><option value="">请选择</option>'+options+'</select></label><label class="upload"><input type="file" accept="image/jpeg,image/png,image/webp" id="community-pic"><span id="community-preview">＋ 上传现场商品照片</span></label><label class="field">商品名称<input id="community-name" required maxlength="60" placeholder="如 星黛露 · 柠檬挂件"></label><div class="community-fields"><label class="field">类别<select id="community-category">'+cats+'</select></label><label class="field">系列<input id="community-series" required maxlength="40" placeholder="如 柠檬系列"></label></div><label class="field">现场价格 HK$（选填）<input id="community-price" inputmode="numeric" type="number" min="0" max="99999" placeholder="例如 70"></label><label class="field">补充说明（选填）<textarea id="community-note" maxlength="300" rows="2" placeholder="现场情况或需纠正的信息"></textarea></label><label class="community-consent"><input required type="checkbox" id="community-consent"><span>我确认可分享这些图片与信息，图片不含他人隐私；同意审核通过后公开展示。</span></label><button class="primary" id="community-submit">提交审核</button><button type="button" class="link" data-act="new">只添加到我自己的清单</button><p id="community-error" role="status" class="community-error"></p></form>');
 let photo='';
 const form=$('#community-form'),target=$('#target'),submit=$('#community-submit'),error=$('#community-error');
 form.querySelectorAll('[name=kind]').forEach(el=>el.onchange=()=>{if(form.elements.kind.value==='correction') correctionPicker()});
 target.onchange=()=>{const p=catalog.find(p=>p.id===target.value);if(p){$('#community-name').value=p.name;$('#community-category').value=categoryOf(p);$('#community-series').value=p.series||'其他款式';$('#community-price').value=p.communityPrice??''}};
 $('#community-pic').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  submit.disabled=true;photo='';error.textContent='';const url=URL.createObjectURL(file);
  try{const im=await img(url),c=document.createElement('canvas'),scale=Math.min(1,900/Math.max(im.width,im.height));c.width=Math.max(1,Math.round(im.width*scale));c.height=Math.max(1,Math.round(im.height*scale));const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);photo=c.toDataURL('image/jpeg',.76);$('#community-preview').innerHTML='<img alt="投稿照片" src="'+photo+'">'}catch{error.textContent='图片无法打开，请换一张'}finally{URL.revokeObjectURL(url);submit.disabled=false}
 };
 form.onsubmit=async e=>{
  e.preventDefault();error.textContent='';if(form.elements.kind.value==='new'&&!photo){error.textContent='新增商品需要上传照片';return}
  submit.disabled=true;submit.textContent='提交中…';
  try{
   const res=await fetch('/api/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({visitor:visitorId,type:form.elements.kind.value,target:target.value,name:$('#community-name').value,category:$('#community-category').value,series:$('#community-series').value,price:$('#community-price').value,note:$('#community-note').value,photo,consent:$('#community-consent').checked})});
   const data=await res.json();if(!res.ok)throw Error(data.error||'提交失败');show('community-done','谢谢你一起共建！','<div class="community-success"><span>✦</span><p>商品资料已提交，审核通过后会展示在公共图鉴中。</p><button class="primary" data-act="close">继续逛图鉴</button></div>');
  }catch(e){error.textContent=e.message||'网络暂时不可用';submit.disabled=false;submit.textContent='重新提交'}
 };
}
function correctionPicker(){
 show('correction-picker','选择要纠正的商品','<label class="search"><i>'+icon('search')+'</i><input id="correction-search" type="search" placeholder="搜索角色、系列或商品名称" aria-label="搜索商品"></label><div id="correction-results" class="correction-results"></div><button class="link" data-act="community">返回补充商品</button>');
 const renderResults=()=>{const q=$('#correction-search').value.trim().toLowerCase(),matches=catalog.filter(p=>(p.name+' '+(p.series||'')+' '+p.id).toLowerCase().includes(q));$('#correction-results').innerHTML=matches.map(p=>'<button type="button" data-act="correct" data-id="'+esc(p.id)+'" class="correction-choice">'+art(p)+'<span>'+esc(p.name)+'</span></button>').join('')||'<p>没有找到，可直接补充新商品。</p>'};$('#correction-search').oninput=renderResults;renderResults();
}
function correctionForm(p){
 if(!p||p.mine)return;
 const cats=['挂件','玩偶','包袋','配饰','家居','玩具','其他'].map(c=>'<option>'+c+'</option>').join('');
 show('correction','纠正商品信息','<form id="quick-correction" class="community-form"><div class="correction-selected">'+art(p)+'<strong>'+esc(p.name)+'</strong><button type="button" class="link" data-act="correction-picker">换一款</button></div><label class="field">哪里需要修改？<textarea id="correction-note" rows="2" maxlength="300" placeholder="如 价格有误、商品图不是同款、现场缺货"></textarea></label><label class="field">正确现场价 HK$（选填）<input type="number" id="correction-price" min="0" max="99999" inputmode="numeric" placeholder="例如 60"></label><label class="upload correction-upload"><input type="file" accept="image/jpeg,image/png,image/webp" id="correction-pic"><span id="correction-preview">＋ 补充正确照片（选填）</span></label><details class="correction-more"><summary>修改名称或分类（选填）</summary><label class="field">正确名称<input id="correction-name" maxlength="60" placeholder="'+esc(p.name)+'"></label><label class="field">正确类别<select id="correction-category"><option value="">保持不变</option>'+cats+'</select></label><label class="field">正确系列<input id="correction-series" maxlength="40" placeholder="'+esc(p.series||'其他款式')+'"></label></details><p class="community-intro">提交即表示同意审核后公开更正；请勿上传含个人隐私的照片。</p><button class="primary" id="correction-submit">提交纠错</button><p class="community-error" id="correction-error" role="status"></p></form>');
 let photo='';const submit=$('#correction-submit'),error=$('#correction-error');
 $('#correction-pic').onchange=async e=>{const file=e.target.files[0];if(!file)return;submit.disabled=true;photo='';error.textContent='';const url=URL.createObjectURL(file);try{const im=await img(url),c=document.createElement('canvas'),scale=Math.min(1,900/Math.max(im.width,im.height));c.width=Math.max(1,Math.round(im.width*scale));c.height=Math.max(1,Math.round(im.height*scale));const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);photo=c.toDataURL('image/jpeg',.76);$('#correction-preview').innerHTML='<img alt="更正照片" src="'+photo+'">'}catch{error.textContent='图片无法打开，请换一张'}finally{URL.revokeObjectURL(url);submit.disabled=false}};
 $('#quick-correction').onsubmit=async e=>{e.preventDefault();const body={visitor:visitorId,type:'correction',target:p.id,name:$('#correction-name').value.trim(),category:$('#correction-category').value,series:$('#correction-series').value.trim(),price:$('#correction-price').value,note:$('#correction-note').value.trim(),photo,consent:true};
 if(!body.note&&!body.price&&!body.photo&&!body.name&&!body.category&&!body.series){error.textContent='填写一项需要纠正的信息即可';return}
 submit.disabled=true;submit.textContent='提交中…';error.textContent='';try{const r=await fetch('/api/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}),d=await r.json();if(!r.ok)throw Error(d.error||'提交失败');show('community-done','谢谢你一起共建！','<div class="community-success"><span>✦</span><p>纠错已提交，审核后会更新图鉴。</p><button class="primary" data-act="close">继续逛图鉴</button></div>')}catch(e){error.textContent=e.message||'网络暂时不可用';submit.disabled=false;submit.textContent='重新提交'}};
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b?.dataset.act==='community')communityForm();if(b?.dataset.act==='correction-picker')correctionPicker();if(b?.dataset.act==='correct')correctionForm(find(b.dataset.id));if(b?.dataset.act==='privacy'){show('privacy','隐私与图片说明','<p>清单和备注只保存在当前浏览器。匿名统计使用随机浏览器编号记录访问、选购和卡片操作，不收集姓名、手机号或清单备注。你可以关闭统计。</p><p>公共投稿经人工审核后展示，不要上传私人聊天或他人个人资料。图鉴用于特卖选款参考，非迪士尼官方商店。</p><button class="secondary" id="analytics-toggle">'+(analyticsDisabled?'开启匿名统计':'关闭匿名统计')+'</button>');$('#analytics-toggle').onclick=()=>{analyticsDisabled=!analyticsDisabled;try{localStorage.setItem('pickie.noAnalytics',analyticsDisabled?'1':'0')}catch{};$('#analytics-toggle').textContent=analyticsDisabled?'开启匿名统计':'关闭匿名统计';toast('设置已更新')}}});
track('visit');track(seller?'seller':'buyer');loadCommunity();
