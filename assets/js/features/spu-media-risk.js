/* 产品资料中的商标处理演示。接口未接入；状态与结果均为原型模拟。 */
const spuRiskStores=new Map();
let spuRiskActiveImage=null;
function spuRiskStore(){
  if(!spuRiskStores.has(activeProductSpu)){
    let next=0;
    const make=(samples,scope)=>samples.map(sample=>({id:`image-${++next}`,scope,original:sample.original,processed:sample.processed||null,current:sample.processed||null,status:sample.processed?'已去除':'未发现',reason:sample.hits.length?`检出 ${sample.hits.map(hit=>hit[0]).join('、')} 等标识`:'未检出商标 / Logo',location:sample.hits.map(hit=>hit[1]).join('；'),revision:1,sample}));
    const store={images:[...make(spuRiskReportSamples,'spu'),...make(spuRiskReportSamples.slice(0,4),'sku-0'),...make(spuRiskReportSamples.slice(4),'sku-1')],variants:['黑色','粉色'],next,initialized:true};
    spuRiskStores.set(activeProductSpu,store);
  }
  return spuRiskStores.get(activeProductSpu);
}
function spuRiskImage(id){return spuRiskStore().images.find(image=>image.id===id);}
function spuRiskEscape(value){return escapeHtml(String(value||''));}
function spuRiskBadge(image){return `<button type="button" class="spu-risk-badge ${image.status==='已去除'?'done':'found'}" title="检出商标 · ${spuRiskEscape(image.status)} · 查看检测详情" aria-label="检出商标，${spuRiskEscape(image.status)}，查看检测详情" onclick="event.stopPropagation();spuRiskOpen('${image.id}')"><span>AI检出</span><small>${image.status==='已去除'?'已处理':'待复核'}</small></button>`;}
function spuRiskSetStyle(style){const media=document.getElementById('spuEditMedia');media.classList.remove('risk-style-a','risk-style-b','risk-style-c');media.classList.add(`risk-style-${style}`);document.querySelectorAll('[data-risk-style]').forEach(button=>button.classList.toggle('active',button.dataset.riskStyle===style));}
function spuRiskCard(image,index){
  const risky=!['未发现','待检测','检测中'].includes(image.status);
  return `<div class="spu-media-card ${risky?'has-risk':''}" data-image-id="${image.id}"><div class="spu-media-photo" role="button" tabindex="0" aria-label="选择图片 ${index+1}" onclick="spuRiskToggleSelect(this)" onkeydown="if(event.target===this&&(event.key==='Enter'||event.key===' ')){event.preventDefault();spuRiskToggleSelect(this)}"><input type="checkbox" aria-label="选择图片 ${index+1}" tabindex="-1"><span class="spu-photo-check">✓</span><img src="${image.current||image.original}" alt="产品图片 ${index+1}" onload="spuRiskSetResolution(this)">${risky?spuRiskBadge(image):''}<div class="spu-photo-tools"><button type="button" title="放大图片" aria-label="放大图片" onclick="event.stopPropagation();spuRiskZoom('${image.id}')">⌕</button><button type="button" title="删除图片" aria-label="删除图片" onclick="event.stopPropagation();spuRiskDeleteOne('${image.id}')">×</button></div><span class="spu-photo-resolution"></span></div><div class="spu-media-meta"><small>标签</small><b>${['白底图','尺寸图','功能图','展示图','场景图','细节图'][index%6]}</b></div><div class="spu-media-meta"><small>来源</small><b>${image.sample?'供应商图':'上传图片'}</b></div></div>`;
}
function spuRiskSetResolution(img){img.closest('.spu-media-photo').querySelector('.spu-photo-resolution').textContent=`${img.naturalWidth}×${img.naturalHeight}`;}
function spuRiskToggleSelect(photo){const input=photo.querySelector('input[type=checkbox]');input.checked=!input.checked;photo.classList.toggle('selected',input.checked);}
spuMediaSelectAll=function(checked){document.querySelectorAll('#spuEditMedia .spu-media-card input[type=checkbox]').forEach(input=>{input.checked=checked;input.closest('.spu-media-photo').classList.toggle('selected',checked);});};
function spuRiskZoom(id){const image=spuRiskImage(id);if(!image)return;const viewer=document.getElementById('spuImageViewer');viewer.querySelector('img').src=image.current||image.original;viewer.hidden=false;}
function spuRiskZoomCompare(id,kind){const image=spuRiskImage(id);if(!image)return;const viewer=document.getElementById('spuImageViewer');viewer.querySelector('img').src=kind==='original'?image.original:(image.processed||image.original);viewer.hidden=false;}
function spuRiskCloseZoom(){document.getElementById('spuImageViewer').hidden=true;}
function spuRiskDeleteOne(id){const store=spuRiskStore();store.images=store.images.filter(image=>image.id!==id);if(spuRiskActiveImage===id)spuRiskClose();renderSpuMedia();toast('图片已删除');}
function spuRiskUpload(scope){return `<button type="button" class="spu-media-upload" onclick="spuRiskChooseUpload('${scope}')"><span>＋</span>上传图片</button>`;}
renderSpuMedia=function(){
  const store=spuRiskStore();
  document.getElementById('spuMediaSpu').innerHTML=spuRiskUpload('spu')+store.images.filter(image=>image.scope==='spu').map(spuRiskCard).join('');
  document.getElementById('spuMediaSkus').innerHTML=store.variants.map((color,row)=>`<div class="spu-media-sku"><label><input type="checkbox"> <span>${spuRiskEscape(activeProductSpu)}<br>${spuRiskEscape(color)}</span></label><div class="spu-media-sku-content"><div class="spu-media-score">◉　<b>产品资料评分: 100分</b><small>完善的商品信息可生成多套刊登实例，建议您根据提示优化商品信息哦!</small></div><div class="spu-media-sku-gallery">${spuRiskUpload(`sku-${row}`)}${store.images.filter(image=>image.scope===`sku-${row}`).map(spuRiskCard).join('')}</div></div></div>`).join('');
  const counts={};store.images.forEach(image=>counts[image.status]=(counts[image.status]||0)+1);
  document.getElementById('spuRiskSummary').innerHTML=`<span>共 ${store.images.length} 张</span><strong>${counts['已去除']||0} 张已处理</strong><em>${(counts['发现商标']||0)+(counts['处理失败']||0)} 张需关注</em><span>${counts['待检测']||0} 张待检测</span>`;
  if(!store.initialized){store.initialized=true;spuMediaRunDetection('all');}
};
function spuRiskDetectOne(image){
  image.status='检测中';renderSpuMedia();
  setTimeout(()=>{
    if(image.status!=='检测中')return;
    const n=Number(image.id.split('-')[1]);
    if(n%5===2||n%7===0){
      image.status='发现商标';image.reason='检测到疑似第三方品牌商标，建议核对后使用处理图。';image.location=n%2?'图片右上角，约占画面 8%':'产品正面偏下，约占画面 12%';
      renderSpuMedia();
      setTimeout(()=>spuRiskProcess(image),650);
    }else{image.status='未发现';image.reason='本次检测未发现疑似商标。';image.location='—';renderSpuMedia();}
  },550);
}
function spuRiskProcess(image){
  if(image.status!=='发现商标')return;
  image.status='处理中';renderSpuMedia();
  setTimeout(()=>{
    if(image.status!=='处理中')return;
    image.status=Number(image.id.split('-')[1])%7===0?'处理失败':'已去除';
    if(image.status==='已去除'){image.processed=image.original;image.current=image.processed;} // 演示图沿用原素材；真实接入时替换为编辑接口返回图。
    renderSpuMedia();
  },800);
}
function spuMediaRunDetection(scope){
  spuRiskStore().images.filter(image=>!image.sample&&(scope==='all'||image.scope===scope)).forEach(spuRiskDetectOne);
  toast('已提交图片商标检测');
}
function spuRiskOpen(id){
  const image=spuRiskImage(id);if(!image)return;
  spuRiskActiveImage=id;
  const processed=!!image.processed;
  const usingProcessed=processed&&image.current===image.processed;
  const report=image.sample?window.spuRiskFullReports?.[image.sample.code]:null;
  const fullResult=report?.analysis?`<div class="spu-risk-analysis">${report.analysis}</div>`:`<p class="spu-risk-empty">${spuRiskEscape(image.reason||'暂无更详细的检测分析')}</p>`;
  const imageOwner=image.scope==='spu'?'SPU 图片':`SKU 图片 · ${spuRiskEscape(spuRiskStore().variants[Number(image.scope.split('-')[1])]||'未命名变体')}`;
  const status=image.status==='已去除'?'已完成去标处理':image.status==='使用原图'?'当前使用原图':spuRiskEscape(image.status);
  const metrics=report?.metrics?.length?`<div class="spu-risk-metrics">${report.metrics.map(metric=>`<div class="${metric.level}"><span>${spuRiskEscape(metric.label)}</span><b>${spuRiskEscape(metric.value)}</b></div>`).join('')}</div>`:'';
  const detail=document.getElementById('spuMediaDetail');
  detail.innerHTML=`<div class="spu-risk-dialog" role="dialog" aria-modal="false" aria-label="图片风险检测详情">
    <header class="spu-risk-drawer-header"><div><h2>图片风险检测详情</h2><p>查看检测结果与图片处理记录</p></div><button class="spu-risk-close" onclick="spuRiskClose()" aria-label="关闭">×</button></header>
    <div class="spu-risk-drawer-body">
      <div class="spu-risk-context"><div><span>SPU</span><strong>${spuRiskEscape(activeProductSpu)}</strong></div><div><span>图片归属</span><strong>${imageOwner}</strong></div></div>
      <div class="spu-risk-state"><div><span class="spu-risk-state-dot"></span><strong>检测到商标风险</strong><small>${status}</small></div><p>当前展示：${usingProcessed?'去商标处理图':'原图'}</p></div>
      <section class="spu-risk-drawer-section"><h3>图片对比</h3><div class="spu-risk-comparison"><div><b>原图</b><button type="button" class="spu-risk-preview" onclick="spuRiskZoomCompare('${id}','original')" aria-label="放大原图"><img src="${image.original}" alt="原图"><span>点击放大</span></button></div><div><b>${processed?'去商标处理图':'当前图片'}</b><button type="button" class="spu-risk-preview" onclick="spuRiskZoomCompare('${id}','processed')" aria-label="放大处理图"><img src="${image.processed||image.original}" alt="处理图"><span>点击放大</span></button></div></div></section>
      <section class="spu-risk-drawer-section"><h3>检测结果</h3>${metrics}<div class="spu-risk-report-summary">${report?.summary||spuRiskEscape(image.reason||'正在检测，结果生成后可查看。')}</div><details class="spu-risk-full-result"><summary>查看完整检测分析</summary>${fullResult}</details></section>
      <p class="spu-risk-warning">使用原图时请先确认商标风险。处理图上架前仍需核对画面内容。</p>
    </div>
    <footer class="spu-risk-drawer-footer"><button class="${usingProcessed?'':'active'}" onclick="spuRiskUseOriginal('${id}')">使用原图</button><button class="${usingProcessed?'active':''}" onclick="spuRiskUseProcessed('${id}')" ${processed?'':'disabled'}>使用处理图</button><button class="spu-risk-retry" onclick="spuRiskRetry('${id}')">重新检测</button></footer>
  </div>`;
  detail.hidden=false;
};
function spuRiskClose(){document.getElementById('spuMediaDetail').hidden=true;}
function spuRiskUseOriginal(id){const image=spuRiskImage(id);image.current=null;image.status='使用原图';renderSpuMedia();spuRiskOpen(id);toast('已切回原图，请关注商标风险');}
function spuRiskUseProcessed(id){const image=spuRiskImage(id);if(!image.processed)return;image.current=image.processed;image.status='已去除';renderSpuMedia();spuRiskOpen(id);}
function spuRiskRetry(id){const image=spuRiskImage(id);spuRiskClose();if(image.sample){image.status='检测中';renderSpuMedia();setTimeout(()=>{image.status=image.sample.processed?'已去除':'未发现';renderSpuMedia();spuRiskOpen(id);},700);return;}spuRiskDetectOne(image);}
let spuRiskUploadScope='spu',spuRiskReplaceId=null;
function spuRiskChooseUpload(scope){spuRiskUploadScope=scope;spuRiskReplaceId=null;document.getElementById('spuMediaFile').click();}
function spuRiskReplace(id){spuRiskReplaceId=id;document.getElementById('spuMediaFile').click();}
spuMediaUpload=function(event){
  const files=[...event.target.files];if(!files.length)return;
  const store=spuRiskStore();
  files.forEach((file,index)=>{
    const src=URL.createObjectURL(file);
    let image=spuRiskReplaceId&&index===0?spuRiskImage(spuRiskReplaceId):null;
    if(image){image.original=src;image.current=null;image.processed=null;image.sample=null;image.revision++;image.reason='';image.location='';}
    else{image={id:`image-${++store.next}`,scope:spuRiskUploadScope,original:src,current:null,status:'待检测',reason:'',location:'',revision:1};store.images.push(image);}
    spuRiskDetectOne(image);
  });
  spuRiskReplaceId=null;event.target.value='';toast('图片已变更，正在重新检测');
};
function spuMediaAddVariant(){const store=spuRiskStore();store.variants.push(`新变体 ${store.variants.length-1}`);renderSpuMedia();toast('新变体已添加，上传图片后自动检测');}
spuMediaDelete=function(){const ids=[...document.querySelectorAll('#spuEditMedia .spu-media-card input:checked')].map(box=>box.closest('.spu-media-card').dataset.imageId);if(!ids.length){toast('请先选择图片');return;}const store=spuRiskStore();store.images=store.images.filter(image=>!ids.includes(image.id));renderSpuMedia();toast('已删除选中图片');};
spuMediaCopy=function(){const ids=[...document.querySelectorAll('#spuMediaSpu .spu-media-card input:checked')].map(box=>box.closest('.spu-media-card').dataset.imageId);if(!ids.length){toast('请先选择 SPU 图片');return;}const store=spuRiskStore();ids.forEach(id=>store.variants.forEach((_,row)=>{const src=spuRiskImage(id).original;const image={id:`image-${++store.next}`,scope:`sku-${row}`,original:src,current:null,status:'待检测',reason:'',location:'',revision:1};store.images.push(image);spuRiskDetectOne(image);}));renderSpuMedia();toast('已复制到 SKU，正在检测新增图片');};
const spuRiskReportSamples=[
  {code:'PLS_33AC',name:'翻斗鞋柜营销图',original:'https://imageosscn.oss-cn-shenzhen.aliyuncs.com/mpath/cimage_5be0def77befcd31.jpg',processed:null,hits:[]},
  {code:'PHO_33KJ',name:'清洁用品推车',original:'https://imageosscn.oss-cn-shenzhen.aliyuncs.com/mpath/cimage_ba8b4158a2d6408a.jpg',processed:'https://edith-files.oss-cn-shenzhen.aliyuncs.com/edith/gpt_image/711797322702044970.jpg',hits:[['Turtle Wax（龟牌）等','推车上的清洁喷雾罐及瓶装用品','瓶身品牌 Logo、文字与品牌配色']]},
  {code:'NEW_01',name:'书架置物架场景',original:'https://imageosscn.oss-cn-shenzhen.aliyuncs.com/178090202659458807.jpg',processed:'https://edith-files.oss-cn-shenzhen.aliyuncs.com/edith/gpt_image/301797322707012862.jpg',hits:[['Marshall','中间置物架第 2 层音箱正前方','手写花体文字商标'],['HP（惠普）','右侧置物架第 3 层打印机中央面板','圆形 hp Logo'],['KINFOLK','中间置物架第 4 层杂志封面','杂志刊名']]},
  {code:'NEW_02',name:'卧室床头柜场景',original:'https://imageosscn.oss-cn-shenzhen.aliyuncs.com/6412_1784776197630_63197712.jpg',processed:'https://edith-files.oss-cn-shenzhen.aliyuncs.com/edith/gpt_image/541797322707775104.jpg',hits:[['TADAO ANDO','床头左侧书籍封面与书脊','书名文字'],['Apple','中间手机与平板屏幕','类似 iOS MagSafe 的充电 UI'],['Apple','充电底座旁的智能手表','疑似 Apple Watch 外观与 UI']]},
  {code:'NEW_03',name:'书架陈列图 · 主图与特写',original:'https://imageosscn.oss-cn-shenzhen.aliyuncs.com/178090202672291277.jpg',processed:'https://edith-files.oss-cn-shenzhen.aliyuncs.com/edith/gpt_image/661797322732122798.jpg',hits:[['Marshall','主货架第 2 层音箱网罩正中','金属花体徽标'],['Beats by Dre','音箱上方耳机耳罩外侧','圆形 b 图形商标'],['KINFOLK','杂志封面及多个特写','杂志刊名']]},
  {code:'NEW_04',name:'Before / After 对比书架',original:'https://imageosscn.oss-cn-shenzhen.aliyuncs.com/178090202661087134.jpg',processed:'https://edith-files.oss-cn-shenzhen.aliyuncs.com/edith/gpt_image/671797322733598692.jpg',hits:[['SAGMEISTER','左图黑色精装书封皮','书名文字'],['Beats by Dr. Dre','右图耳机耳罩外侧','b 图形商标'],['Marshall','右图复古音箱正前方','手写文字商标'],['KINFOLK','右图第 4 层杂志','杂志刊名']]},
  {code:'NEW_05',name:'书架静物图',original:'https://imageosscn.oss-cn-shenzhen.aliyuncs.com/178090202626661320.jpg',processed:'https://edith-files.oss-cn-shenzhen.aliyuncs.com/edith/gpt_image/381797322732407622.jpg',hits:[['Marshall','书架第 2 层音箱正中','金色手写铭牌'],['Beats by Dre','同层耳机耳罩外侧','圆形 b Logo'],['KINFOLK','书架第 4 层杂志封面与书脊','杂志刊名']]}
];
