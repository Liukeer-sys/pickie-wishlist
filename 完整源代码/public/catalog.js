// 2026-12-29 小红书当天公开笔记；仅作选款参考，非官方货品表。
const sources = [
 {author:'兔子不two',id:'6b333744000000000a03e4c6'},
 {author:'港迪甜心杂货屋',id:'6b3320fa0000000013006883'},
 {author:'SavoKiiii港迪代代',id:'6b3322ec000000000b0040e0'},
 {author:'港迪不辛苦命苦潮玩',id:'6b335522000000000902f558'},
 {author:'Spring在港迪搬砖',id:'6b3334f9000000000401c20c'}
];
const catalog = [
 ['01','星黛露 · 柠檬裙公仔','毛绒',1,0,70,'博主回复特卖 HK$70；有缺货反馈。图中左侧。',[0,.28,.56,.69]],
 ['02','玲娜贝儿 · 柠檬裙公仔','毛绒',1,0,70,'博主回复特卖 HK$70；有缺货反馈。图中右侧。',[.46,.28,.54,.69]],
 ['03','星黛露 · 春日花朵公仔','毛绒',2,0,null,'照片可见蓝色花朵和粉色服装；价格待核。'],
 ['04','玲娜贝儿 · 春日花朵公仔','毛绒',3,0,60,'现场图中可见 HK$60 标牌，结账价以现场为准。'],
 ['05','可琦安 · 旅行箱公仔','毛绒',4,1,null,'图中左侧，旅行箱系列；有缺货反馈。',[0,.3,.53,.62]],
 ['06','玲娜贝儿 · 旅行箱公仔','毛绒',4,1,null,'图中右侧，旅行箱系列；有缺货反馈。',[.43,.3,.57,.62]],
 ['07','可琦安 · 柠檬造型抱枕','家居',5,2,60,'图中黄色柠檬造型商品；照片可见 HK$60 区域。'],
 ['08','星黛露 · 彩色服装公仔','毛绒',6,3,80,'现场 HK$80 区域，具体款式与结账价请核实。',[.04,.44,.59,.41]],
 ['09','奥乐米拉 · 彩色服装公仔','毛绒',6,3,80,'现场 HK$80 区域，具体款式与结账价请核实。',[.36,.45,.55,.44]],
 ['10','星球大战 · 曼达洛人玩具','玩具',7,3,null,'现场展示的包装玩具，价格待核。'],
 ['11','达菲 · 天气系列太阳挂件','挂件',8,4,null,'博主发布的系列款式参考图，单款库存未核实。',[0,0,.5,.5]],
 ['12','雪莉玫 · 天气系列星星挂件','挂件',8,4,null,'博主发布的系列款式参考图，单款库存未核实。',[.5,0,.5,.5]],
 ['13','杰拉多尼 · 天气系列雨云挂件','挂件',8,4,null,'博主发布的系列款式参考图，单款库存未核实。',[0,.5,.5,.5]],
 ['14','奥乐米拉 · 天气系列闪电挂件','挂件',8,4,null,'博主发布的系列款式参考图，单款库存未核实。',[.5,.5,.5,.5]]
].map(([id,name,cat,photo,src,price,detail,region])=>({
 id:'D'+id,name,cat,photo:'photos/sale-'+photo+'.webp',price,detail,region,
 sourceName:sources[src].author,source:'https://www.xiaohongshu.com/explore/'+sources[src].id,
 reference:photo===8
}));

// 主图来自标明 Photo Credit: Hong Kong Disneyland 的第三方商品页。
// 原小红书照片与笔记继续保留为本场特卖依据，白底图不代表当前货量。
const cleanImages = {
  "11": "https://usshoppingsos.com/collections/duffy-friends/products/hkdl-2026-duffy-and-friends-summer-skies-collection-x-duffy-plush-keychain",
  "12": "https://usshoppingsos.com/collections/duffy-friends/products/hkdl-2026-duffy-and-friends-summer-skies-collection-x-shelliemay-plush-keychain",
  "13": "https://usshoppingsos.com/collections/duffy-friends/products/hkdl-2026-duffy-and-friends-summer-skies-collection-x-gelatoni-plush-keychain",
  "14": "https://usshoppingsos.com/collections/duffy-friends/products/hkdl-2026-duffy-and-friends-summer-skies-collection-x-olu-mel-plush-keychain",
  "01": "https://usshoppingsos.com/collections/duffy-friends/products/hkdl-2026-duffy-and-friends-lemon-fiesta-collection-x-stellalou-plush-keychain",
  "02": "https://usshoppingsos.com/products/hkdl-2026-duffy-and-friends-lemon-fiesta-collection-x-linabell-plush-keychain",
  "05": "https://usshoppingsos.com/products/hkdl-2026-duffy-and-friends-travelers-collection-x-cookieann-plush-keychain",
  "06": "https://usshoppingsos.com/collections/shdl-linabell-collection/products/hkdl-2026-duffy-and-friends-travelers-collection-x-linabell-plush-keychain"
};
for (const p of catalog) {
 const link = cleanImages[p.id.slice(1)];
 if(!link)continue;
 p.salePhoto = p.photo;
 p.photo = 'photos/clean/'+p.id+'.jpg';
 p.region = null;
 p.productSource = link;
 p.bg = '#fff';
 if(['D01','D02','D05','D06'].includes(p.id)) {
   p.cat='挂件';
   p.name=p.name.replace('公仔','挂件');
 }
 p.detail=p.detail.replace(/图中(左|右)侧[。；，]?/g,'');
}
catalog.sort((a,b)=>Number(!!b.productSource)-Number(!!a.productSource));

// 2026年三套七宝挂件。系列成员有商品图来源，不代表特卖会逐款在售。
const seriesById = {D01:'柠檬系列',D02:'柠檬系列',D05:'旅行箱系列',D06:'旅行箱系列',D11:'夏日云彩系列',D12:'夏日云彩系列',D13:'夏日云彩系列',D14:'夏日云彩系列'};
const seriesOrder = ['柠檬系列','旅行箱系列','夏日云彩系列','其他款式'];
const characterOrder = ['达菲','雪莉玫','杰拉多尼','星黛露','可琦安','奥乐米拉','玲娜贝儿'];
for (const p of catalog) {
 p.series = seriesById[p.id] || '其他款式';
 p.character = p.name.split(' · ')[0];
}
catalog.push(...[
  {
    "id": "W04",
    "name": "星黛露 · 天气系列挂件",
    "cat": "挂件",
    "series": "夏日云彩系列",
    "character": "星黛露",
    "price": null,
    "unverified": true,
    "bg": "#fff",
    "detail": "已找到2026年同系列商品资料，尚未核实该款是否参加12/29特卖。可加入清单请代购代为确认，价格和库存以现场为准。",
    "productSource": "https://usshoppingsos.com/collections/duffy-friends/products/hkdl-2026-duffy-and-friends-summer-skies-collection-x-stellalou-plush-keychain",
    "photo": "photos/clean/W04.jpg"
  },
  {
    "id": "W05",
    "name": "可琦安 · 天气系列挂件",
    "cat": "挂件",
    "series": "夏日云彩系列",
    "character": "可琦安",
    "price": null,
    "unverified": true,
    "bg": "#fff",
    "detail": "已找到2026年同系列商品资料，尚未核实该款是否参加12/29特卖。可加入清单请代购代为确认，价格和库存以现场为准。",
    "productSource": "https://usshoppingsos.com/collections/duffy-friends/products/hkdl-2026-duffy-and-friends-summer-skies-collection-x-cookieann-plush-keychain",
    "photo": "photos/clean/W05.jpg"
  },
  {
    "id": "W07",
    "name": "玲娜贝儿 · 天气系列挂件",
    "cat": "挂件",
    "series": "夏日云彩系列",
    "character": "玲娜贝儿",
    "price": null,
    "unverified": true,
    "bg": "#fff",
    "detail": "已找到2026年同系列商品资料，尚未核实该款是否参加12/29特卖。可加入清单请代购代为确认，价格和库存以现场为准。",
    "productSource": "https://usshoppingsos.com/collections/duffy-friends/products/hkdl-2026-duffy-and-friends-summer-skies-collection-x-linabell-sitting-plush-keychain",
    "photo": "photos/clean/W07.jpg"
  },
  {
    "id": "T01",
    "name": "达菲 · 旅行箱挂件",
    "cat": "挂件",
    "series": "旅行箱系列",
    "character": "达菲",
    "price": null,
    "unverified": true,
    "bg": "#fff",
    "detail": "已找到2026年同系列商品资料，尚未核实该款是否参加12/29特卖。可加入清单请代购代为确认，价格和库存以现场为准。",
    "productSource": "https://usshoppingsos.com/collections/duffy-friends/products/hkdl-2026-duffy-and-friends-travelers-collection-x-duffy-plush-keychain",
    "photo": "photos/clean/T01.jpg"
  },
  {
    "id": "T02",
    "name": "雪莉玫 · 旅行箱挂件",
    "cat": "挂件",
    "series": "旅行箱系列",
    "character": "雪莉玫",
    "price": null,
    "unverified": true,
    "bg": "#fff",
    "detail": "已找到2026年同系列商品资料，尚未核实该款是否参加12/29特卖。可加入清单请代购代为确认，价格和库存以现场为准。",
    "productSource": "https://usshoppingsos.com/collections/duffy-friends/products/hkdl-2026-duffy-and-friends-travelers-collection-x-shelliemay-plush-keychain",
    "photo": "photos/clean/T02.jpg"
  },
  {
    "id": "T03",
    "name": "杰拉多尼 · 旅行箱挂件",
    "cat": "挂件",
    "series": "旅行箱系列",
    "character": "杰拉多尼",
    "price": null,
    "unverified": true,
    "bg": "#fff",
    "detail": "已找到2026年同系列商品资料，尚未核实该款是否参加12/29特卖。可加入清单请代购代为确认，价格和库存以现场为准。",
    "productSource": "https://usshoppingsos.com/collections/duffy-friends/products/hkdl-2026-duffy-and-friends-travelers-collection-x-gelatoni-plush-keychain",
    "photo": "photos/clean/T03.jpg"
  },
  {
    "id": "T04",
    "name": "星黛露 · 旅行箱挂件",
    "cat": "挂件",
    "series": "旅行箱系列",
    "character": "星黛露",
    "price": null,
    "unverified": true,
    "bg": "#fff",
    "detail": "已找到2026年同系列商品资料，尚未核实该款是否参加12/29特卖。可加入清单请代购代为确认，价格和库存以现场为准。",
    "productSource": "https://usshoppingsos.com/collections/duffy-friends/products/hkdl-2026-duffy-and-friends-travelers-collection-x-stellalou-plush-keychain",
    "photo": "photos/clean/T04.jpg"
  },
  {
    "id": "T06",
    "name": "奥乐米拉 · 旅行箱挂件",
    "cat": "挂件",
    "series": "旅行箱系列",
    "character": "奥乐米拉",
    "price": null,
    "unverified": true,
    "bg": "#fff",
    "detail": "已找到2026年同系列商品资料，尚未核实该款是否参加12/29特卖。可加入清单请代购代为确认，价格和库存以现场为准。",
    "productSource": "https://usshoppingsos.com/collections/all/products/hkdl-2026-duffy-and-friends-travelers-collection-x-olu-mel-plush-keychain",
    "photo": "photos/clean/T06.jpg"
  },
  {
    "id": "L02",
    "name": "雪莉玫 · 柠檬挂件",
    "cat": "挂件",
    "series": "柠檬系列",
    "character": "雪莉玫",
    "price": null,
    "unverified": true,
    "bg": "#fff",
    "detail": "已找到2026年同系列商品资料，尚未核实该款是否参加12/29特卖。可加入清单请代购代为确认，价格和库存以现场为准。",
    "productSource": "https://usshoppingsos.com/collections/accessories-jewelry/products/hkdl-2026-duffy-and-friends-lemon-fiesta-collection-x-shelliemay-plush-keychain",
    "photo": "photos/clean/L02.jpg"
  },
  {
    "id": "L01",
    "name": "达菲 · 柠檬挂件",
    "cat": "挂件",
    "series": "柠檬系列",
    "character": "达菲",
    "price": null,
    "unverified": true,
    "bg": "#fff",
    "detail": "已找到2026年同系列商品资料，尚未核实该款是否参加12/29特卖。可加入清单请代购代为确认，价格和库存以现场为准。",
    "productSource": "https://usshoppingsos.com/products/hkdl-2026-duffy-and-friends-lemon-fiesta-collection-x-duffy-plush-keychain",
    "photo": "photos/clean/L01.jpg"
  },
  {
    "id": "L03",
    "name": "杰拉多尼 · 柠檬挂件",
    "cat": "挂件",
    "series": "柠檬系列",
    "character": "杰拉多尼",
    "price": null,
    "unverified": true,
    "bg": "#fff",
    "detail": "已找到2026年同系列商品资料，尚未核实该款是否参加12/29特卖。可加入清单请代购代为确认，价格和库存以现场为准。",
    "productSource": "https://usshoppingsos.com/collections/accessories-jewelry/products/hkdl-2026-duffy-and-friends-lemon-fiesta-collection-x-gelatoni-plush-keychain",
    "photo": "photos/clean/L03.jpg"
  },
  {
    "id": "L06",
    "name": "奥乐米拉 · 柠檬挂件",
    "cat": "挂件",
    "series": "柠檬系列",
    "character": "奥乐米拉",
    "price": null,
    "unverified": true,
    "bg": "#fff",
    "detail": "已找到2026年同系列商品资料，尚未核实该款是否参加12/29特卖。可加入清单请代购代为确认，价格和库存以现场为准。",
    "productSource": "https://usshoppingsos.com/collections/keychains/products/hkdl-2026-duffy-and-friends-lemon-fiesta-collection-x-olu-mel-plush-keychain",
    "photo": "photos/clean/L06.jpg"
  },
  {
    "id": "L05",
    "name": "可琦安 · 柠檬挂件",
    "cat": "挂件",
    "series": "柠檬系列",
    "character": "可琦安",
    "price": null,
    "unverified": true,
    "bg": "#fff",
    "detail": "已找到2026年同系列商品资料，尚未核实该款是否参加12/29特卖。可加入清单请代购代为确认，价格和库存以现场为准。",
    "productSource": "https://usshoppingsos.com/products/hkdl-2026-duffy-and-friends-lemon-fiesta-collection-x-cookieann-plush-keychain",
    "photo": "photos/clean/L05.jpg"
  }
]);
catalog.sort((a,b)=>seriesOrder.indexOf(a.series)-seriesOrder.indexOf(b.series)||characterOrder.indexOf(a.character)-characterOrder.indexOf(b.character)||a.id.localeCompare(b.id));

// Published launch-price reference, separate from sale observations.
for (const p of catalog) {
 if(p.series==='柠檬系列'&&p.cat==='挂件'){
  p.originalPrice=199;
  p.originalPriceSource='https://tdrexplorer.com/duffy-and-friends-lemon-fiesta-collection-at-hong-kong-disneyland/';
 }
}


// Expanded catalog from the 12/29 reported item list and independently matched product images.
catalog.push(...[
 {
  "id": "LS01",
  "name": "达菲 · 柠檬坐姿挂件",
  "character": "达菲",
  "series": "柠檬坐姿系列",
  "cat": "挂件",
  "photo": "photos/clean/LS01.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-2026-duffy-and-friends-lemon-fiesta-collection-x-duffy-sitting-plush-keychain",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "LS02",
  "name": "雪莉玫 · 柠檬坐姿挂件",
  "character": "雪莉玫",
  "series": "柠檬坐姿系列",
  "cat": "挂件",
  "photo": "photos/clean/LS02.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-2026-duffy-and-friends-lemon-fiesta-collection-x-shelliemay-sitting-plush-keychain",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "LS03",
  "name": "玲娜贝儿 · 柠檬坐姿挂件",
  "character": "玲娜贝儿",
  "series": "柠檬坐姿系列",
  "cat": "挂件",
  "photo": "photos/clean/LS03.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-2026-duffy-and-friends-lemon-fiesta-collection-x-linabell-sitting-plush-keychain",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "LS04",
  "name": "星黛露 · 柠檬坐姿挂件",
  "character": "星黛露",
  "series": "柠檬坐姿系列",
  "cat": "挂件",
  "photo": "photos/clean/LS04.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-2026-duffy-and-friends-lemon-fiesta-collection-x-stellalou-sitting-plush-keychain",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "LS05",
  "name": "杰拉多尼 · 柠檬坐姿挂件",
  "character": "杰拉多尼",
  "series": "柠檬坐姿系列",
  "cat": "挂件",
  "photo": "photos/clean/LS05.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-2026-duffy-and-friends-lemon-fiesta-collection-x-gelatoni-sitting-plush-keychain",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "LS06",
  "name": "可琦安 · 柠檬坐姿挂件",
  "character": "可琦安",
  "series": "柠檬坐姿系列",
  "cat": "挂件",
  "photo": "photos/clean/LS06.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-2026-duffy-and-friends-lemon-fiesta-collection-x-cookieann-sitting-plush-keychain",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "LS07",
  "name": "奥乐米拉 · 柠檬坐姿挂件",
  "character": "奥乐米拉",
  "series": "柠檬坐姿系列",
  "cat": "挂件",
  "photo": "photos/clean/LS07.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-2026-duffy-and-friends-lemon-fiesta-collection-x-olu-mel-sitting-plush-keychain",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "FO01",
  "name": "杰拉多尼 · 森林挂件",
  "character": "杰拉多尼",
  "series": "森林系列",
  "cat": "挂件",
  "photo": "photos/clean/FO01.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-forest-wander-collection-x-gelatoni-plush-keychain",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "FO02",
  "name": "达菲 · 森林挂件",
  "character": "达菲",
  "series": "森林系列",
  "cat": "挂件",
  "photo": "photos/clean/FO02.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-forest-wander-collection-x-duffy-plush-keychain",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "FO03",
  "name": "玲娜贝儿 · 森林挂件",
  "character": "玲娜贝儿",
  "series": "森林系列",
  "cat": "挂件",
  "photo": "photos/clean/FO03.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-forest-wander-collection-x-linabell-plush-keychain",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "FO04",
  "name": "星黛露 · 森林挂件",
  "character": "星黛露",
  "series": "森林系列",
  "cat": "挂件",
  "photo": "photos/clean/FO04.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-forest-wander-collection-x-stellalou-plush-keychain",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "FO05",
  "name": "可琦安 · 森林挂件",
  "character": "可琦安",
  "series": "森林系列",
  "cat": "挂件",
  "photo": "photos/clean/FO05.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-forest-wander-collection-x-cookieann-plush-keychain",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "FO06",
  "name": "雪莉玫 · 森林挂件",
  "character": "雪莉玫",
  "series": "森林系列",
  "cat": "挂件",
  "photo": "photos/clean/FO06.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-forest-wander-collection-x-shelliemay-plush-keychain",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "FO07",
  "name": "奥乐米拉 · 森林挂件",
  "character": "奥乐米拉",
  "series": "森林系列",
  "cat": "挂件",
  "photo": "photos/clean/FO07.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-forest-wander-collection-x-olu-mel-plush-keychain",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "FP01",
  "name": "达菲 · 森林公仔",
  "character": "达菲",
  "series": "森林系列",
  "cat": "毛绒",
  "photo": "photos/clean/FP01.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-forest-wander-collection-x-duffy-plush-toy",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "FP02",
  "name": "玲娜贝儿 · 森林公仔",
  "character": "玲娜贝儿",
  "series": "森林系列",
  "cat": "毛绒",
  "photo": "photos/clean/FP02.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-forest-wander-collection-x-linabell-plush-toy",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "FP03",
  "name": "星黛露 · 森林公仔",
  "character": "星黛露",
  "series": "森林系列",
  "cat": "毛绒",
  "photo": "photos/clean/FP03.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-forest-wander-collection-x-stellalou-plush-toy",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 80,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "FP04",
  "name": "杰拉多尼 · 森林公仔",
  "character": "杰拉多尼",
  "series": "森林系列",
  "cat": "毛绒",
  "photo": "photos/clean/FP04.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-forest-wander-collection-x-gelatoni-plush-toy",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 80,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "FP05",
  "name": "雪莉玫 · 森林公仔",
  "character": "雪莉玫",
  "series": "森林系列",
  "cat": "毛绒",
  "photo": "photos/clean/FP05.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-forest-wander-collection-x-shelliemay-plush-toy",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 80,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "FP06",
  "name": "可琦安 · 森林公仔",
  "character": "可琦安",
  "series": "森林系列",
  "cat": "毛绒",
  "photo": "photos/clean/FP06.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-forest-wander-collection-x-cookieann-plush-toy",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "FP07",
  "name": "奥乐米拉 · 森林公仔",
  "character": "奥乐米拉",
  "series": "森林系列",
  "cat": "毛绒",
  "photo": "photos/clean/FP07.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-forest-wander-collection-x-olu-mel-plush-toy",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 80,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "RA01",
  "name": "达菲 · 雨衣挂件",
  "character": "达菲",
  "series": "雨衣系列",
  "cat": "挂件",
  "photo": "photos/clean/RA01.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-raincoat-plush-keychain-x-duffy",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "RA02",
  "name": "星黛露 · 雨衣挂件",
  "character": "星黛露",
  "series": "雨衣系列",
  "cat": "挂件",
  "photo": "photos/clean/RA02.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-raincoat-plush-keychain-x-stellalou",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "RA03",
  "name": "玲娜贝儿 · 雨衣挂件",
  "character": "玲娜贝儿",
  "series": "雨衣系列",
  "cat": "挂件",
  "photo": "photos/clean/RA03.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-raincoat-plush-keychain-x-gelatoni-copy",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "RA04",
  "name": "杰拉多尼 · 雨衣挂件",
  "character": "杰拉多尼",
  "series": "雨衣系列",
  "cat": "挂件",
  "photo": "photos/clean/RA04.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-raincoat-plush-keychain-x-gelatoni",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "RA05",
  "name": "雪莉玫 · 雨衣挂件",
  "character": "雪莉玫",
  "series": "雨衣系列",
  "cat": "挂件",
  "photo": "photos/clean/RA05.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-raincoat-plush-keychain-x-shelliemay",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "RA06",
  "name": "奥乐米拉 · 雨衣挂件",
  "character": "奥乐米拉",
  "series": "雨衣系列",
  "cat": "挂件",
  "photo": "photos/clean/RA06.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-raincoat-plush-keychain-x-linabell-copy",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "RA07",
  "name": "可琦安 · 雨衣挂件",
  "character": "可琦安",
  "series": "雨衣系列",
  "cat": "挂件",
  "photo": "photos/clean/RA07.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-cookieann-raincoat-plush-keychain",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "LB01",
  "name": "玲娜贝儿 · 柠檬中号手提包",
  "character": "玲娜贝儿",
  "series": "柠檬系列",
  "cat": "包袋",
  "photo": "photos/clean/LB01.jpg",
  "bg": "#fff",
  "productSource": "https://castleplanethk.com/products/pre-order-hkdl-linabell-mini-face-tote-bag-duffy-and-friends-lemon-fiesta-2026",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 120,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "LB02",
  "name": "雪莉玫 · 柠檬双肩包",
  "character": "雪莉玫",
  "series": "柠檬系列",
  "cat": "包袋",
  "photo": "photos/clean/LB02.jpg",
  "bg": "#fff",
  "productSource": "https://castleplanethk.com/products/pre-order-hkdl-shelliemay-backpack-duffy-and-friends-lemon-fiesta-2026",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 150,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "LB03",
  "name": "可琦安 · 柠檬斜挎包",
  "character": "可琦安",
  "series": "柠檬系列",
  "cat": "包袋",
  "photo": "photos/clean/LB03.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-2026-duffy-and-friends-lemon-fiesta-collection-x-linabell-hair-accessories-copy-1",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "JE01",
  "name": "达菲 · 牛仔挂件",
  "character": "达菲",
  "series": "牛仔系列",
  "cat": "挂件",
  "photo": "photos/clean/JE01.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-plush-keychain-x-jean-style-duffy",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "JE02",
  "name": "星黛露 · 牛仔挂件",
  "character": "星黛露",
  "series": "牛仔系列",
  "cat": "挂件",
  "photo": "photos/clean/JE02.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-plush-keychain-x-jean-style-stellalou",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "JE03",
  "name": "玲娜贝儿 · 牛仔挂件",
  "character": "玲娜贝儿",
  "series": "牛仔系列",
  "cat": "挂件",
  "photo": "photos/clean/JE03.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-plush-keychain-x-jean-style-linabell",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "JE04",
  "name": "雪莉玫 · 牛仔挂件",
  "character": "雪莉玫",
  "series": "牛仔系列",
  "cat": "挂件",
  "photo": "photos/clean/JE04.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-plush-keychain-x-jean-style-shelliemay-1",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "JE05",
  "name": "杰拉多尼 · 牛仔挂件",
  "character": "杰拉多尼",
  "series": "牛仔系列",
  "cat": "挂件",
  "photo": "photos/clean/JE05.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-plush-keychain-x-jean-style-gelatoni",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "JE06",
  "name": "可琦安 · 牛仔挂件",
  "character": "可琦安",
  "series": "牛仔系列",
  "cat": "挂件",
  "photo": "photos/clean/JE06.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-plush-keychain-x-jean-style-cookie",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "JE07",
  "name": "奥乐米拉 · 牛仔挂件",
  "character": "奥乐米拉",
  "series": "牛仔系列",
  "cat": "挂件",
  "photo": "photos/clean/JE07.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-plush-keychain-x-jean-style-olu-mel",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "BA01",
  "name": "达菲 · 庆典气球挂件",
  "character": "达菲",
  "series": "庆典气球系列",
  "cat": "挂件",
  "photo": "photos/clean/BA01.jpg",
  "bg": "#fff",
  "productSource": "https://castleplanethk.com/products/hkdl-duffy-plush-bag-charm-duffy-friends-celebration-balloon-2025",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "BA02",
  "name": "雪莉玫 · 庆典气球挂件",
  "character": "雪莉玫",
  "series": "庆典气球系列",
  "cat": "挂件",
  "photo": "photos/clean/BA02.jpg",
  "bg": "#fff",
  "productSource": "https://castleplanethk.com/products/pre-order-hkdl-shelliemay-plush-bag-charm-duffy-friends-celebration-balloon-2025",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "BA03",
  "name": "星黛露 · 庆典气球挂件",
  "character": "星黛露",
  "series": "庆典气球系列",
  "cat": "挂件",
  "photo": "photos/clean/BA03.jpg",
  "bg": "#fff",
  "productSource": "https://castleplanethk.com/products/pre-order-hkdl-stellalou-plush-bag-charm-duffy-friends-celebration-balloon-2025",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "BA04",
  "name": "玲娜贝儿 · 庆典气球挂件",
  "character": "玲娜贝儿",
  "series": "庆典气球系列",
  "cat": "挂件",
  "photo": "photos/clean/BA04.jpg",
  "bg": "#fff",
  "productSource": "https://castleplanethk.com/products/pre-order-hkdl-linabell-plush-bag-charm-duffy-friends-celebration-balloon-2025",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "BA05",
  "name": "可琦安 · 庆典气球挂件",
  "character": "可琦安",
  "series": "庆典气球系列",
  "cat": "挂件",
  "photo": "photos/clean/BA05.jpg",
  "bg": "#fff",
  "productSource": "https://castleplanethk.com/products/pre-order-hkdl-cookieann-plush-bag-charm-duffy-friends-celebration-balloon-2025",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "BA06",
  "name": "奥乐米拉 · 庆典气球挂件",
  "character": "奥乐米拉",
  "series": "庆典气球系列",
  "cat": "挂件",
  "photo": "photos/clean/BA06.jpg",
  "bg": "#fff",
  "productSource": "https://castleplanethk.com/products/pre-order-hkdl-olumel-plush-bag-charm-duffy-friends-celebration-balloon-2025",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "SS01",
  "name": "达菲 · SS公仔",
  "character": "达菲",
  "series": "常规SS公仔",
  "cat": "毛绒",
  "photo": "photos/clean/SS01.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-x-duffy-plush-toy-size-ss",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 80,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "SS02",
  "name": "星黛露 · SS公仔",
  "character": "星黛露",
  "series": "常规SS公仔",
  "cat": "毛绒",
  "photo": "photos/clean/SS02.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-x-stellalou-plush-toy-size-ss",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 80,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "SS03",
  "name": "杰拉多尼 · SS公仔",
  "character": "杰拉多尼",
  "series": "常规SS公仔",
  "cat": "毛绒",
  "photo": "photos/clean/SS03.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-x-gelatoni-plush-toy-size-ss",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 80,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "SS04",
  "name": "玲娜贝儿 · SS公仔",
  "character": "玲娜贝儿",
  "series": "常规SS公仔",
  "cat": "毛绒",
  "photo": "photos/clean/SS04.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-x-linabell-plush-toy-size-ss",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "SS05",
  "name": "雪莉玫 · SS公仔",
  "character": "雪莉玫",
  "series": "常规SS公仔",
  "cat": "毛绒",
  "photo": "photos/clean/SS05.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-x-shelliemay-plush-toy-size-ss",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 80,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "SS06",
  "name": "可琦安 · SS公仔",
  "character": "可琦安",
  "series": "常规SS公仔",
  "cat": "毛绒",
  "photo": "photos/clean/SS06.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-x-cookieann-plush-toy-size-ss",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "SS07",
  "name": "奥乐米拉 · SS公仔",
  "character": "奥乐米拉",
  "series": "常规SS公仔",
  "cat": "毛绒",
  "photo": "photos/clean/SS07.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-x-olu-mel-plush-toy-size-ss",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 80,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "SB01",
  "name": "达菲 · 身体斜挎包",
  "character": "达菲",
  "series": "身体斜挎包系列",
  "cat": "包袋",
  "photo": "photos/clean/SB01.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-collection-x-duffy-plush-shaped-shoulder-bag",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "SB02",
  "name": "雪莉玫 · 身体斜挎包",
  "character": "雪莉玫",
  "series": "身体斜挎包系列",
  "cat": "包袋",
  "photo": "photos/clean/SB02.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-collection-x-shelliemay-plush-shaped-shoulder-bag",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "SB03",
  "name": "星黛露 · 身体斜挎包",
  "character": "星黛露",
  "series": "身体斜挎包系列",
  "cat": "包袋",
  "photo": "photos/clean/SB03.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-collection-x-stellalou-plush-shaped-shoulder-bag",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。"
 },
 {
  "id": "SB04",
  "name": "杰拉多尼 · 身体斜挎包",
  "character": "杰拉多尼",
  "series": "身体斜挎包系列",
  "cat": "包袋",
  "photo": "photos/clean/SB04.jpg",
  "bg": "#fff",
  "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-collection-x-gelatoni-plush-shaped-shoulder-bag",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。"
 },
 {
  "id": "PD01",
  "name": "达菲 · 巡游公仔",
  "character": "达菲",
  "series": "巡游系列",
  "cat": "毛绒",
  "photo": "photos/clean/PD01.jpg",
  "bg": "#fff",
  "productSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 80,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。",
  "originalPrice": 289,
  "originalPriceSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/"
 },
 {
  "id": "PD02",
  "name": "星黛露 · 巡游公仔",
  "character": "星黛露",
  "series": "巡游系列",
  "cat": "毛绒",
  "photo": "photos/clean/PD02.jpg",
  "bg": "#fff",
  "productSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 80,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。",
  "originalPrice": 289,
  "originalPriceSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/"
 },
 {
  "id": "PD03",
  "name": "玲娜贝儿 · 巡游公仔",
  "character": "玲娜贝儿",
  "series": "巡游系列",
  "cat": "毛绒",
  "photo": "photos/clean/PD03.jpg",
  "bg": "#fff",
  "productSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 80,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。",
  "originalPrice": 289,
  "originalPriceSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/"
 },
 {
  "id": "PD04",
  "name": "雪莉玫 · 巡游公仔",
  "character": "雪莉玫",
  "series": "巡游系列",
  "cat": "毛绒",
  "photo": "photos/clean/PD04.jpg",
  "bg": "#fff",
  "productSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 80,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。",
  "originalPrice": 289,
  "originalPriceSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/"
 },
 {
  "id": "PD05",
  "name": "可琦安 · 巡游公仔",
  "character": "可琦安",
  "series": "巡游系列",
  "cat": "毛绒",
  "photo": "photos/clean/PD05.jpg",
  "bg": "#fff",
  "productSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。",
  "originalPrice": 289,
  "originalPriceSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/"
 },
 {
  "id": "PD06",
  "name": "杰拉多尼 · 巡游公仔",
  "character": "杰拉多尼",
  "series": "巡游系列",
  "cat": "毛绒",
  "photo": "photos/clean/PD06.jpg",
  "bg": "#fff",
  "productSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 80,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。",
  "originalPrice": 289,
  "originalPriceSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/"
 },
 {
  "id": "PD07",
  "name": "奥乐米拉 · 巡游公仔",
  "character": "奥乐米拉",
  "series": "巡游系列",
  "cat": "毛绒",
  "photo": "photos/clean/PD07.jpg",
  "bg": "#fff",
  "productSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 80,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。",
  "originalPrice": 289,
  "originalPriceSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/"
 },
 {
  "id": "PD08",
  "name": "星黛露 · 巡游挂件",
  "character": "星黛露",
  "series": "巡游系列",
  "cat": "挂件",
  "photo": "photos/clean/PD08.jpg",
  "bg": "#fff",
  "productSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。",
  "originalPrice": 199,
  "originalPriceSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/"
 },
 {
  "id": "PD09",
  "name": "玲娜贝儿 · 巡游挂件",
  "character": "玲娜贝儿",
  "series": "巡游系列",
  "cat": "挂件",
  "photo": "photos/clean/PD09.jpg",
  "bg": "#fff",
  "productSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。",
  "originalPrice": 199,
  "originalPriceSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/"
 },
 {
  "id": "PD10",
  "name": "雪莉玫 · 巡游挂件",
  "character": "雪莉玫",
  "series": "巡游系列",
  "cat": "挂件",
  "photo": "photos/clean/PD10.jpg",
  "bg": "#fff",
  "productSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。",
  "originalPrice": 199,
  "originalPriceSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/"
 },
 {
  "id": "PD11",
  "name": "达菲 · 巡游挂件",
  "character": "达菲",
  "series": "巡游系列",
  "cat": "挂件",
  "photo": "photos/clean/PD11.jpg",
  "bg": "#fff",
  "productSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。",
  "originalPrice": 199,
  "originalPriceSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/"
 },
 {
  "id": "PD12",
  "name": "奥乐米拉 · 巡游挂件",
  "character": "奥乐米拉",
  "series": "巡游系列",
  "cat": "挂件",
  "photo": "photos/clean/PD12.jpg",
  "bg": "#fff",
  "productSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": null,
  "reported": false,
  "unverified": true,
  "detail": "同系列商品图已匹配；本场单款未确认。",
  "originalPrice": 199,
  "originalPriceSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/"
 },
 {
  "id": "PD13",
  "name": "杰拉多尼 · 巡游挂件",
  "character": "杰拉多尼",
  "series": "巡游系列",
  "cat": "挂件",
  "photo": "photos/clean/PD13.jpg",
  "bg": "#fff",
  "productSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。",
  "originalPrice": 199,
  "originalPriceSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/"
 },
 {
  "id": "PD14",
  "name": "可琦安 · 巡游挂件",
  "character": "可琦安",
  "series": "巡游系列",
  "cat": "挂件",
  "photo": "photos/clean/PD14.jpg",
  "bg": "#fff",
  "productSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/",
  "source": "https://www.xiaohongshu.com/explore/6b332265000000000f02833a",
  "sourceName": "奇迹小圆 · 12/29商品清单",
  "price": 60,
  "reported": true,
  "unverified": false,
  "detail": "当日清单有列出该款，库存以现场为准。",
  "originalPrice": 199,
  "originalPriceSource": "https://tdrexplorer.com/duffy-and-friends-friendtastic-parade-plush-collection-by-hong-kong-disneyland/"
 }
]);
for (const g of ['柠檬坐姿系列','庆典气球系列','雨衣系列','森林系列','巡游系列','牛仔系列','常规SS公仔','身体斜挎包系列']) seriesOrder.splice(seriesOrder.indexOf('其他款式'),0,g);
catalog.sort((a,b)=>seriesOrder.indexOf(a.series)-seriesOrder.indexOf(b.series)||characterOrder.indexOf(a.character)-characterOrder.indexOf(b.character)||a.id.localeCompare(b.id));
// The 12/29 list describes these already-listed variants explicitly; prices are reported sale prices, not original prices.
for (const p of catalog) {
 const reported=(p.series==='柠檬系列'&&p.cat==='挂件'&&['达菲','雪莉玫','杰拉多尼','星黛露','玲娜贝儿'].includes(p.character))||(p.series==='旅行箱系列'&&p.cat==='挂件')||(p.series==='夏日云彩系列'&&['达菲','雪莉玫','杰拉多尼','奥乐米拉'].includes(p.character));
 if(reported){p.reported=true;p.unverified=false;p.reference=false;p.price=p.series==='柠檬系列'?70:60;if(!p.source){p.source='https://www.xiaohongshu.com/explore/6b332265000000000f02833a';p.sourceName='奇迹小圆 · 12/29商品清单';}p.detail='12/29当日清单列出该款，价格和库存请以现场为准。';}
}

// Refinement: independently matched the exact garment, character and design to clearer real product photos.
// No synthetic product images are used.
const photoRefinements = {
 JE01: 'https://castleplanethk.com/products/hkdl-duffy-denim-plush-keychain-denim-series-ready-stock',
 JE02: 'https://castleplanethk.com/products/hkdl-stellalou-denim-plush-keychain-denim-series-ready-stock',
 JE03: 'https://castleplanethk.com/products/hkdl-linabell-denim-plush-keychain-denim-series-ready-stock',
 JE04: 'https://castleplanethk.com/products/hkdl-shelliemay-denim-plush-keychain-denim-series-ready-stock',
 JE05: 'https://castleplanethk.com/products/hkdl-gelatoni-denim-plush-keychain-denim-series-ready-stock',
 JE06: 'https://castleplanethk.com/products/hkdl-cookieann-denim-plush-keychain-denim-series-ready-stock',
 RA01: 'https://www.ebay.com/itm/395017252446',
 RA05: 'https://mushop.com.au/products/2025-hong-kong-disneyland-raincoat-series-shelliemay-plush-bag-keychain',
 RA07: 'https://pokeke.com.au/collections/cookieann',
 D10: 'https://www.disneystore.eu/star-wars-the-mandalorian-and-grogu-ball-popper-417130888123.html'
};
for (const p of catalog) {
 if (!photoRefinements[p.id]) continue;
 if(p.source && !p.salePhoto && p.id==='D10')p.salePhoto=p.photo;
 p.photo='photos/clean/'+p.id+'-v9.jpg';
 p.productSource=photoRefinements[p.id];
 p.region=null;
 p.bg='#fff';
 if(p.id==='D10')p.name='星球大战 · 曼达洛人弹球玩具';
}
// A strap was visible on the lemon bag, and the parade outfits match the exact launch images.
// Merge duplicate listings but keep the event observations and migrate previously saved quantities.
const catalogAliases={D07:'LB03',D08:'PD02',D09:'PD07'};
for (const [from,to] of Object.entries(catalogAliases)) {
 const old=catalog.find(p=>p.id===from), canonical=catalog.find(p=>p.id===to);
 if(!old||!canonical)continue;
 canonical.salePhoto=old.photo;
 canonical.saleSource=old.source;
 canonical.reported=true;
 canonical.unverified=false;
 canonical.price=canonical.price??old.price;
 catalog.splice(catalog.indexOf(old),1);
}

// 12/30 follow-up: event references are kept separate from launch imagery and retail prices.
const dec30Source='https://www.xiaohongshu.com/explore/6b33e120000000000c00f95b';
const dec29Guide='https://www.xiaohongshu.com/explore/6b333fce000000000d033313';
const dec29List='https://www.xiaohongshu.com/explore/6b332265000000000f02833a';
const voyageSource='https://tdrexplorer.com/duffy-and-friends-springtime-voyage-collection-at-hong-kong-disneyland/';
const voyageCharms=['达菲','星黛露','可琦安','奥乐米拉','玲娜贝儿','雪莉玫','杰拉多尼'];
const voyagePlush=['达菲','可琦安','奥乐米拉','雪莉玫','玲娜贝儿','杰拉多尼','星黛露'];
for (const [ids,chars,cat,word,original] of [['SC',voyageCharms,'挂件','挂件',199],['SP',voyagePlush,'毛绒','公仔',249]]) {
  for(let i=0;i<chars.length;i++){
    const character=chars[i],id=ids+(i+1);
    const fresh=ids==='SC'&&['星黛露','杰拉多尼','奥乐米拉'].includes(character);
    const earlier=ids==='SC'&&['可琦安','雪莉玫'].includes(character)||ids==='SP'&&character==='杰拉多尼';
    const reported=fresh||earlier;
    catalog.push({id,name:character+' · 春日航海'+word,character,cat,series:'春日航海系列',photo:'photos/clean/'+id+'.jpg',bg:'#fff',productSource:voyageSource,originalPrice:original,originalPriceSource:voyageSource,source:fresh?dec30Source:earlier?dec29List:dec29Guide,sourceName:fresh?'爱蹦迪七宝图鉴 · 12/30':earlier?'奇迹小圆 · 12/29商品清单':'爱蹦迪小程序 · 12/29商品图鉴',reported,unverified:!reported,price:reported?60:null,detail:reported?'特卖笔记列出该款，价格与库存以现场为准。':'同系列完整款式参考，本场该款尚待确认。'});
  }
}
const chocolate=[
 ['CH1','雪莉玫','https://usshoppingsos.com/products/hkdl-2026-chocolate-theme-costume-x-stellalou-plush-keychain-copy',60],
 ['CH2','星黛露','https://usshoppingsos.com/products/hkdl-2026-chocolate-theme-costume-x-linabell-plush-keychain-copy',60],
 ['CH3','玲娜贝儿','https://usshoppingsos.com/products/hkdl-2026-chocolate-theme-costume-x-linabell-plush-keychain',60]
];
for(const [id,character,productSource,price] of chocolate){
 catalog.push({id,name:character+' · 甜点挂件',character,series:'甜点系列',cat:'挂件',photo:'photos/clean/'+id+'.jpg',bg:'#fff',productSource,source:character==='星黛露'?dec29List:dec30Source,sourceName:character==='星黛露'?'奇迹小圆 · 12/29商品清单':'爱蹦迪七宝图鉴 · 12/30',reported:true,unverified:false,price,detail:'特卖清单有列出，图为同款实拍，库存以现场为准。'});
}
catalog.push(
 {id:'CP1',name:'奥乐米拉 · 迷你背包零钱包',character:'奥乐米拉',series:'迷你零钱包系列',cat:'包袋',photo:'photos/clean/CP1.jpg',bg:'#fff',productSource:'https://usshoppingsos.com/products/hkdl-duffy-friends-x-olu-mel-backpack-shaped-coin-pouch',source:dec30Source,sourceName:'爱蹦迪七宝图鉴 · 12/30',price:50,reported:true,unverified:false,detail:'图鉴列出迷你零钱包，商品图与款式一致。'},
 {id:'GR1',name:'杰拉多尼 · 毕业公仔',character:'杰拉多尼',series:'毕业系列',cat:'毛绒',photo:'photos/clean/GR1.jpg',bg:'#fff',productSource:'https://usshoppingsos.com/products/hkdl-gelatoni-graduation-cap-plush-toy',source:dec29List,sourceName:'奇迹小圆 · 12/29商品清单',price:80,reported:true,unverified:true,detail:'清单列出毕业杰拉多尼，具体款式需现场确认，商品图为毕业帽款参考。'}
);
for(const g of ['春日航海系列','甜点系列','迷你零钱包系列','毕业系列'])seriesOrder.splice(seriesOrder.indexOf('其他款式'),0,g);
catalog.sort((a,b)=>seriesOrder.indexOf(a.series)-seriesOrder.indexOf(b.series)||characterOrder.indexOf(a.character)-characterOrder.indexOf(b.character)||a.id.localeCompare(b.id));

// Seven-character completion: verified catalog items, sale participation not confirmed.
catalog.push(...[
  {
    "id": "GR2",
    "name": "雪莉玫 · 毕业公仔",
    "character": "雪莉玫",
    "cat": "毛绒",
    "series": "毕业系列",
    "photo": "photos/clean/GR2.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/products/hkdl-shelliemay-graduation-cap-plush-toy",
    "price": null,
    "reported": false,
    "unverified": true,
    "detail": "同系列商品，尚未核实该款是否参加本场特卖。"
  },
  {
    "id": "GR3",
    "name": "可琦安 · 毕业公仔",
    "character": "可琦安",
    "cat": "毛绒",
    "series": "毕业系列",
    "photo": "photos/clean/GR3.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/products/hkdl-cookieann-graduation-cap-plush-toy-1",
    "price": null,
    "reported": false,
    "unverified": true,
    "detail": "同系列商品，尚未核实该款是否参加本场特卖。"
  },
  {
    "id": "GR4",
    "name": "奥乐米拉 · 毕业公仔",
    "character": "奥乐米拉",
    "cat": "毛绒",
    "series": "毕业系列",
    "photo": "photos/clean/GR4.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/products/hkdl-olu-mel-graduation-cap-plush-toy-1",
    "price": null,
    "reported": false,
    "unverified": true,
    "detail": "同系列商品，尚未核实该款是否参加本场特卖。"
  },
  {
    "id": "CP2",
    "name": "达菲 · 迷你背包零钱包",
    "character": "达菲",
    "cat": "包袋",
    "series": "迷你零钱包系列",
    "photo": "photos/clean/CP2.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-x-duffy-backpack-shaped-coin-pouc",
    "price": null,
    "reported": false,
    "unverified": true,
    "detail": "同类迷你背包零钱包，不同发售批次的款式及材质可能不同；尚未核实该款是否参加本场特卖。"
  },
  {
    "id": "CP3",
    "name": "玲娜贝儿 · 迷你背包零钱包",
    "character": "玲娜贝儿",
    "cat": "包袋",
    "series": "迷你零钱包系列",
    "photo": "photos/clean/CP3.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-x-linabell-backpack-shaped-coin-pouch",
    "price": null,
    "reported": false,
    "unverified": true,
    "detail": "同类迷你背包零钱包，不同发售批次的款式及材质可能不同；尚未核实该款是否参加本场特卖。"
  },
  {
    "id": "CP4",
    "name": "可琦安 · 迷你背包零钱包",
    "character": "可琦安",
    "cat": "包袋",
    "series": "迷你零钱包系列",
    "photo": "photos/clean/CP4.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-xcookieann-backpack-shaped-coin-pouch",
    "price": null,
    "reported": false,
    "unverified": true,
    "detail": "同类迷你背包零钱包，不同发售批次的款式及材质可能不同；尚未核实该款是否参加本场特卖。"
  },
  {
    "id": "CP5",
    "name": "杰拉多尼 · 迷你背包零钱包",
    "character": "杰拉多尼",
    "cat": "包袋",
    "series": "迷你零钱包系列",
    "photo": "photos/clean/CP5.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-x-gelatoni-backpack-shaped-coin-pouc",
    "price": null,
    "reported": false,
    "unverified": true,
    "detail": "同类迷你背包零钱包，不同发售批次的款式及材质可能不同；尚未核实该款是否参加本场特卖。"
  },
  {
    "id": "CP6",
    "name": "雪莉玫 · 迷你背包零钱包",
    "character": "雪莉玫",
    "cat": "包袋",
    "series": "迷你零钱包系列",
    "photo": "photos/clean/CP6.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/products/hkdl-duffy-friends-x-shelliemay-backpack-shaped-coin-pouc-1",
    "price": null,
    "reported": false,
    "unverified": true,
    "detail": "同类迷你背包零钱包，不同发售批次的款式及材质可能不同；尚未核实该款是否参加本场特卖。"
  },
  {
    "id": "GR5",
    "name": "达菲 · 毕业公仔",
    "character": "达菲",
    "cat": "毛绒",
    "series": "毕业系列",
    "photo": "photos/clean/GR5.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/products/hkdl-duffy-graduation-cap-plush-toy",
    "price": null,
    "reported": false,
    "unverified": true,
    "detail": "同系列商品，尚未核实该款是否参加本场特卖。"
  },
  {
    "id": "GR6",
    "name": "星黛露 · 毕业公仔",
    "character": "星黛露",
    "cat": "毛绒",
    "series": "毕业系列",
    "photo": "photos/clean/GR6.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/products/hkdl-stellalou-graduation-cap-plush-toy",
    "price": null,
    "reported": false,
    "unverified": true,
    "detail": "同系列商品，尚未核实该款是否参加本场特卖。"
  },
  {
    "id": "GR7",
    "name": "玲娜贝儿 · 毕业公仔",
    "character": "玲娜贝儿",
    "cat": "毛绒",
    "series": "毕业系列",
    "photo": "photos/clean/GR7.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/products/hkdl-linabell-graduation-cap-plush-toy-1",
    "price": null,
    "reported": false,
    "unverified": true,
    "detail": "同系列商品，尚未核实该款是否参加本场特卖。"
  },
  {
    "id": "CP7",
    "name": "星黛露 · 迷你背包零钱包",
    "character": "星黛露",
    "cat": "包袋",
    "series": "迷你零钱包系列",
    "photo": "photos/clean/CP7.jpg",
    "bg": "#fff",
    "productSource": "https://www.ebay.com/itm/287799542634",
    "price": null,
    "reported": false,
    "unverified": true,
    "detail": "同类迷你背包零钱包，不同发售批次的款式及材质可能不同；尚未核实该款是否参加本场特卖。"
  }
]);
catalog.sort((a,b)=>seriesOrder.indexOf(a.series)-seriesOrder.indexOf(b.series)||characterOrder.indexOf(a.character)-characterOrder.indexOf(b.character)||a.id.localeCompare(b.id));

// Square presentation crops retain the source photograph for detail and card export.
const squarePhotoIds = new Set(["BA01", "BA02", "BA03", "BA04", "BA05", "BA06", "CH1", "CH2", "CH3", "CP2", "CP3", "CP5", "CP6", "CP7", "D03", "D04", "GR1", "GR2", "GR3", "GR4", "GR5", "GR6", "GR7", "JE03", "JE07", "LB03", "RA01", "RA02", "RA03", "RA04", "RA06", "SS01", "SS02", "SS03", "SS04", "SS05", "SS06", "SS07"]);
for (const p of catalog) if (squarePhotoIds.has(p.id)) p.tilePhoto = "photos/square/" + p.id + ".jpg";

// Verified against the creator’s Dec 30 compilation; sourced individual retail photos.
catalog.push(...[
  {
    "id": "X17N",
    "name": "尼克 · 大脸零钱包",
    "character": "尼克",
    "cat": "包袋",
    "series": "疯狂动物城系列",
    "photo": "photos/clean/X17N.jpg",
    "tilePhoto": "photos/square/X17N.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/collections/movie-zootopia/products/hkdl-nick-wilde-big-face-pouch-with-strap-1",
    "source": "https://xhslink.com/o/4JgBq573EtQ",
    "sourceName": "云尼娜雪糕 · 12/30 特卖图鉴",
    "price": null,
    "reported": true,
    "unverified": false,
    "detail": "12/30 作者汇总图标注 50 区。对应商品图为第三方商品页实拍；库存和价格以现场为准。"
  },
  {
    "id": "X17J",
    "name": "朱迪 · 大脸零钱包",
    "character": "朱迪",
    "cat": "包袋",
    "series": "疯狂动物城系列",
    "photo": "photos/clean/X17J.jpg",
    "tilePhoto": "photos/square/X17J.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/collections/movie-zootopia/products/hkdl-judy-hopps-big-face-pouch-with-strap",
    "source": "https://xhslink.com/o/4JgBq573EtQ",
    "sourceName": "云尼娜雪糕 · 12/30 特卖图鉴",
    "price": null,
    "reported": true,
    "unverified": false,
    "detail": "12/30 作者汇总图标注 50 区。对应商品图为第三方商品页实拍；库存和价格以现场为准。"
  },
  {
    "id": "X17I",
    "name": "钢铁侠 · 头盔造型双肩包",
    "character": "钢铁侠",
    "cat": "包袋",
    "series": "漫威系列",
    "photo": "photos/clean/X17I.jpg",
    "tilePhoto": "photos/square/X17I.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/products/hkdl-iron-man-light-up-backpack",
    "source": "https://xhslink.com/o/4JgBq573EtQ",
    "sourceName": "云尼娜雪糕 · 12/30 特卖图鉴",
    "price": null,
    "reported": true,
    "unverified": false,
    "detail": "12/30 作者汇总图标注 80 区。对应商品图为第三方商品页实拍；库存和价格以现场为准。"
  },
  {
    "id": "X17C",
    "name": "奇奇 · 西部牛仔挂件",
    "character": "奇奇",
    "cat": "挂件",
    "series": "奇奇蒂蒂牛仔系列",
    "photo": "photos/clean/X17C.jpg",
    "tilePhoto": "photos/square/X17C.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/products/hkdl-2026-chip-dale-grizzly-gulch-collection-x-chip-plush-keychain",
    "source": "https://xhslink.com/o/4JgBq573EtQ",
    "sourceName": "云尼娜雪糕 · 12/30 特卖图鉴",
    "price": null,
    "reported": true,
    "unverified": false,
    "detail": "12/30 作者汇总图标注 60 区。对应商品图为第三方商品页实拍；库存和价格以现场为准。"
  },
  {
    "id": "X17D",
    "name": "蒂蒂 · 西部牛仔挂件",
    "character": "蒂蒂",
    "cat": "挂件",
    "series": "奇奇蒂蒂牛仔系列",
    "photo": "photos/clean/X17D.jpg",
    "tilePhoto": "photos/square/X17D.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/collections/character-clarice/products/hkdl-2026-chip-dale-grizzly-gulch-collection-x-dale-plush-keychain",
    "source": "https://xhslink.com/o/4JgBq573EtQ",
    "sourceName": "云尼娜雪糕 · 12/30 特卖图鉴",
    "price": null,
    "reported": true,
    "unverified": false,
    "detail": "12/30 作者汇总图标注 60 区。对应商品图为第三方商品页实拍；库存和价格以现场为准。"
  },
  {
    "id": "X17R",
    "name": "克莉丝 · 西部牛仔挂件",
    "character": "克莉丝",
    "cat": "挂件",
    "series": "奇奇蒂蒂牛仔系列",
    "photo": "photos/clean/X17R.jpg",
    "tilePhoto": "photos/square/X17R.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/collections/chip-dale/products/hkdl-2026-chip-dale-grizzly-gulch-collection-x-clarice-plush-keychain",
    "source": "https://xhslink.com/o/4JgBq573EtQ",
    "sourceName": "云尼娜雪糕 · 12/30 特卖图鉴",
    "price": null,
    "reported": true,
    "unverified": false,
    "detail": "12/30 作者汇总图标注 60 区。对应商品图为第三方商品页实拍；库存和价格以现场为准。"
  },
  {
    "id": "X17S",
    "name": "辛巴 · 肩上毛绒公仔",
    "character": "辛巴",
    "cat": "玩偶",
    "series": "狮子王系列",
    "photo": "photos/clean/X17S.jpg",
    "tilePhoto": "photos/square/X17S.jpg",
    "bg": "#fff",
    "productSource": "https://usshoppingsos.com/products/hkdl-simba-shoulder-plush",
    "source": "https://xhslink.com/o/4JgBq573EtQ",
    "sourceName": "云尼娜雪糕 · 12/30 特卖图鉴",
    "price": null,
    "reported": true,
    "unverified": false,
    "detail": "12/30 作者汇总图标注 60 区。对应商品图为第三方商品页实拍；库存和价格以现场为准。"
  }
]);
for (const id of ["W05","W07"]) {
 const p=catalog.find(x=>x.id===id);
 if(p){p.price=60;p.reported=true;p.unverified=false;p.reference=false;p.source="https://xhslink.com/o/4JgBq573EtQ";p.sourceName="云尼娜雪糕 · 12/30 排队区";p.detail="12/30 排队区清单对应同款，现场参考价 HK$60；供应及价格以现场为准。";}
}
catalog.push({id:"X17O",name:"雪宝 · 肩上毛绒公仔",character:"雪宝",cat:"玩偶",series:"冰雪奇缘系列",photo:"photos/clean/X17O.jpg",tilePhoto:"photos/square/X17O.jpg",bg:"#fff",source:"https://xhslink.com/o/4JgBq573EtQ",sourceName:"云尼娜雪糕 · 12/30 特卖图鉴",productSource:"https://usshoppingsos.com/products/hkdl-shoulder-plush-frozen-olag",price:null,reported:false,unverified:true,reference:true,detail:"60区图鉴中出现雪宝毛绒公仔，与该商品外观相符，具体尺寸及发售批次仍待核实。"});
// For photographs where the image is small or a product variant may exist, retain the reference flag rather than assert exact SKU.
for (const p of catalog) if (["X17N","X17J","X17S"].includes(p.id)) {p.reference=true;p.unverified=true;p.reported=false;p.detail+="外观对应，具体尺寸及批次待核实。";}

const hideAndSeekLaunch = 'https://www.disney-magical-kingdom-blog.com/2021/02/Hong-Kong-Disneyland-spring-into-dance-plus-hide-and-seek-nerchandise-2021.html';
const hideAndSeekShellieMay = 'https://www.mineaura.me/products/4608221';
const hideAndSeekCharms = [
  ['HS01', '达菲', '束口袋', hideAndSeekLaunch],
  ['HS02', '雪莉玫', '花篮', hideAndSeekShellieMay],
  ['HS03', '杰拉多尼', '牛仔布袋', hideAndSeekLaunch],
  ['HS04', '星黛露', '粉色提篮', hideAndSeekLaunch],
];

catalog.push(...hideAndSeekCharms.map(([id, character, design, productSource]) => {
  const photo = 'photos/clean/' + id + '.jpg';
  const observed = id === 'HS02';
  return {
    id,
    character,
    name: character + ' · 捉迷藏' + design + '挂件',
    cat: '挂件',
    series: '捉迷藏系列',
    photo,
    tilePhoto: photo,
    bg: '#fff',
    productSource,
    price: null,
    ...(observed
      ? {reported: true, sourceName: '用户提供的特卖现场照片', detail: '现场照片确认港版双粉花款。特卖价格以现场为准。'}
      : {reference: true, originalPrice: 119, originalPriceSource: hideAndSeekLaunch, detail: '香港迪士尼乐园捉迷藏系列手机挂饰。特卖会单款库存与价格待确认。'}),
  };
}));
