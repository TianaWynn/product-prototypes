/* 产品资料中的商标处理演示。接口未接入；状态与结果均为原型模拟。 */
const spuRiskStores=new Map();
let spuRiskActiveImage=null;
let spuRiskZoomState=null,spuRiskPendingUse=null;
function spuRiskStore(){
  if(!spuRiskStores.has(activeProductSpu)){
    let next=0;
    const make=(samples,scope)=>samples.map(sample=>{
      const status=spuRiskBaseStatus(sample);
      const processed=sample.processed||null;
      return {id:`image-${++next}`,scope,original:sample.original,processed,current:status==='已去除'?processed:null,status,reason:sample.hits.length?(sample.suspected?`存疑 ${sample.hits.map(hit=>hit[0]).join('、')} 等标识，未自动处理`:`检出 ${sample.hits.map(hit=>hit[0]).join('、')} 等标识`):'未检出风险',location:sample.hits.map(hit=>hit[1]).join('；'),revision:1,detectedAt:new Date(),sample};
    });
    const store={images:[...make(spuRiskReportSamples,'spu'),...make(spuRiskReportSamples.slice(0,4),'sku-0'),...make(spuRiskReportSamples.slice(4),'sku-1'),...make(spuRiskCleanSamples,'sku-2')],variants:['黑色','粉色','米白'],next,initialized:true};
    spuRiskStores.set(activeProductSpu,store);
  }
  return spuRiskStores.get(activeProductSpu);
}
function spuRiskBaseStatus(sample){
  if(!sample)return '未发现';
  if(sample.keepOriginal)return '使用原图';
  if(sample.suspected)return '存疑风险';
  return sample.processed?'已去除':'未发现';
}
function spuRiskImage(id){return spuRiskStore().images.find(image=>image.id===id);}
function spuRiskSample(image){return image.sample||image.demoSample||null;}
function spuRiskEscape(value){return escapeHtml(String(value||''));}
function spuRiskFormatTime(value){if(!value)return '待检测';const date=new Date(value);const pad=n=>String(n).padStart(2,'0');return `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;}
function spuRiskSkuCode(scope){const row=Number(scope.split('-')[1]);return `${activeProductSpu}${row===0?'BK7H':row===1?'PK7H':`V${row+1}`}`;}
function spuRiskImageTag(image){const sample=spuRiskSample(image);if(sample?.tag)return sample.tag;const siblings=spuRiskStore().images.filter(item=>item.scope===image.scope);return ['白底图','尺寸图','功能图','展示图','场景图','细节图'][siblings.indexOf(image)%6]||'产品图';}
function spuRiskHitType(hit){if(hit[3])return hit[3];return /TADAO ANDO|SAGMEISTER|书籍/.test(hit[0])?'知识产权 IP':'商标 / Logo';}
function spuRiskMetricValue(value){const text=String(value||'');if(/已检出/.test(text))return {text:'已检出',level:'hit'};if(/存疑|疑似/.test(text))return {text:'存疑',level:'warn'};return {text:'未检出',level:'ok'};}
function spuRiskReportStats(report){
  if(!report)return null;
  const metrics=report.metrics||[];
  const hitDims=metrics.map(metric=>/已检出/.test(String(metric.value||'')));
  const suspectDims=metrics.map(metric=>/存疑|疑似/.test(String(metric.value||'')));
  const types=hitDims.filter(Boolean).length;
  const suspectTypes=suspectDims.filter(Boolean).length;
  let items=0,suspectItems=0;
  if(report.analysis){
    const box=document.createElement('div');box.innerHTML=report.analysis;
    let curDim=-1;
    [...box.children].forEach(node=>{
      if(node.tagName==='H5'){
        const text=node.textContent||'';
        curDim=/水印/.test(text)?0:/商标/.test(text)?1:/知识产权|IP/.test(text)?2:/人像/.test(text)?3:-1;
      }else if(curDim>=0){
        const count=node.querySelectorAll('ol > li').length;
        if(hitDims[curDim])items+=count;
        else if(suspectDims[curDim])suspectItems+=count;
      }
    });
  }
  return {types,items,suspectTypes,suspectItems};
}
function spuRiskCategories(image){
  const result=image.detectionResult;
  if(result)return [
    result.has_trademark_logo&&'商标',result.has_ip_content&&'IP',
    result.has_ai_watermark&&'AI水印',result.has_ai_generated_portrait&&'AI人像'
  ].filter(Boolean);
  const sample=spuRiskSample(image);
  if(sample)return [...new Set(sample.hits.map(hit=>({
    '商标 / Logo':'商标','知识产权 IP':'IP','AI 水印':'AI水印','AI 生成人像':'AI人像'
  })[spuRiskHitType(hit)]||spuRiskHitType(hit)))];
  return ['发现商标','处理中','已去除','使用原图'].includes(image.status)?['商标']:[];
}
function spuRiskHasConfirmedFinding(image){
  if(['待检测','检测中','检测失败','处理失败'].includes(image.status))return false;
  const sample=spuRiskSample(image);
  const report=sample&&window.spuRiskFullReports?.[sample.code];
  if(report?.metrics?.length)return report.metrics.some(metric=>spuRiskMetricValue(metric.value).level==='hit');
  if(sample)return !sample.suspected&&sample.hits.length>0;
  const result=image.detectionResult;
  if(result)return ['has_trademark_logo','has_ip_content','has_ai_watermark','has_ai_generated_portrait'].some(key=>result[key]===true);
  return ['发现商标','处理中','已去除','使用原图'].includes(image.status);
}
function spuRiskBadge(image){
  // 仅有存疑结论的图片按普通图片展示；完整结论仍保留在检测记录中。
  if(!spuRiskHasConfirmedFinding(image))return '';
  const categories=spuRiskCategories(image);
  if(!categories.length)return '';
  const usingProcessed=!!image.processed&&image.current===image.processed;
  const label=usingProcessed?'已去标':'侵权风险';
  const title=`${categories.join('、')} · 当前展示${usingProcessed?'AI处理图（已去标）':'原图（存在已检出风险）'} · 查看检测详情`;
  return `<button type="button" class="spu-risk-badge ${usingProcessed?'done':'found'}" title="${spuRiskEscape(title)}" aria-label="${spuRiskEscape(title)}" onclick="event.stopPropagation();spuRiskOpen('${image.id}')"><span>${label}</span></button>`;
}
function spuRiskSetStyle(style){const media=document.getElementById('spuEditMedia');media.classList.remove('risk-style-a','risk-style-b','risk-style-c');media.classList.add(`risk-style-${style}`);}
function spuRiskResolutionBar(image){
  return `<span class="spu-photo-resolution"><span class="spu-photo-resolution-value"></span></span>`;
}
function spuRiskAiMark(image){
  // 仅当前生效图为 AI 处理图时显示半透明小角标（与按钮/详情「AI处理图」用词一致）；原图不标注。
  if(!image.processed||image.current!==image.processed)return '';
  return '<i class="spu-risk-ai-mark" title="当前生效：AI 处理图" aria-label="当前生效：AI 处理图">AI处理图</i>';
}
function spuRiskCard(image,index){
  const badge=spuRiskBadge(image);
  return `<div class="spu-media-card ${badge?'has-risk':''}" data-image-id="${image.id}"><div class="spu-media-status-slot">${badge}</div><div class="spu-media-photo" role="button" tabindex="0" aria-label="选择图片 ${index+1}" onclick="spuRiskToggleSelect(this)" onkeydown="if(event.target===this&&(event.key==='Enter'||event.key===' ')){event.preventDefault();spuRiskToggleSelect(this)}"><input type="checkbox" aria-label="选择图片 ${index+1}" tabindex="-1"><span class="spu-photo-check">✓</span><img src="${image.current||image.original}" alt="产品图片 ${index+1}" onload="spuRiskSetResolution(this)"><div class="spu-photo-tools"><button type="button" title="放大图片" aria-label="放大图片" onclick="event.stopPropagation();spuRiskZoom('${image.id}')"><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="7" cy="7" r="4.3"/><path d="M10.3 10.3 14 14"/></svg></button><button type="button" title="删除图片" aria-label="删除图片" onclick="event.stopPropagation();spuRiskDeleteOne('${image.id}')"><svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3.6 3.6 12.4 12.4"/><path d="M12.4 3.6 3.6 12.4"/></svg></button></div>${spuRiskAiMark(image)}${spuRiskResolutionBar(image)}</div><div class="spu-media-meta"><small>标签</small><b>${spuRiskEscape(spuRiskImageTag(image))}</b></div><div class="spu-media-meta"><small>来源</small><b>${image.sample?'供应商图':'上传图片'}</b></div></div>`;
}
function spuRiskSetResolution(img){img.closest('.spu-media-photo').querySelector('.spu-photo-resolution-value').textContent=`${img.naturalWidth}×${img.naturalHeight}`;}
function spuRiskToggleSelect(photo){const input=photo.querySelector('input[type=checkbox]');input.checked=!input.checked;photo.classList.toggle('selected',input.checked);}
spuMediaSelectAll=function(checked){document.querySelectorAll('#spuEditMedia .spu-media-card input[type=checkbox]').forEach(input=>{input.checked=checked;input.closest('.spu-media-photo').classList.toggle('selected',checked);});};
function spuRiskZoom(id){const image=spuRiskImage(id);if(image)spuRiskZoomCompare(id,image.processed&&image.current===image.processed?'processed':'original');}
function spuRiskZoomCompare(id,kind){const image=spuRiskImage(id);if(!image)return;spuRiskZoomState={id,kind:kind==='processed'&&image.processed?'processed':'original'};spuRiskRenderZoom();const viewer=document.getElementById('spuImageViewer');viewer.hidden=false;viewer.focus();}
function spuRiskRenderZoom(){const {id,kind}=spuRiskZoomState;const image=spuRiskImage(id);if(!image)return;const viewer=document.getElementById('spuImageViewer');const label=kind==='original'?'原图':'AI处理图';const img=viewer.querySelector('img');img.src=kind==='original'?image.original:image.processed;img.alt=label;viewer.querySelector('.spu-viewer-caption').textContent=image.processed?`${label} · ${kind==='original'?'1':'2'} / 2`:label;viewer.classList.toggle('has-comparison',!!image.processed);}
function spuRiskSwitchZoom(){if(!spuRiskZoomState)return;const image=spuRiskImage(spuRiskZoomState.id);if(!image?.processed)return;spuRiskZoomState.kind=spuRiskZoomState.kind==='original'?'processed':'original';spuRiskRenderZoom();}
function spuRiskZoomKeydown(event){if(event.key==='Escape')spuRiskCloseZoom();if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();spuRiskSwitchZoom();}}
function spuRiskCloseZoom(){document.getElementById('spuImageViewer').hidden=true;spuRiskZoomState=null;}
function spuRiskDeleteOne(id){const store=spuRiskStore();store.images=store.images.filter(image=>image.id!==id);if(spuRiskActiveImage===id)spuRiskClose();renderSpuMedia();toast('图片已删除');}
function spuRiskUpload(scope){return `<button type="button" class="spu-media-upload" onclick="spuRiskChooseUpload('${scope}')"><span>＋</span>上传图片</button>`;}
renderSpuMedia=function(){
  const store=spuRiskStore();
  const spuList=store.images.filter(image=>image.scope==='spu');
  document.getElementById('spuMediaSpu').innerHTML=spuRiskUpload('spu')+(spuList.length?spuList.map(spuRiskCard).join(''):'');
  document.getElementById('spuMediaSkus').innerHTML=store.variants.map((color,row)=>{
    const list=store.images.filter(image=>image.scope===`sku-${row}`);
    return `<div class="spu-media-sku"><label><input type="checkbox"> <span>${spuRiskEscape(spuRiskSkuCode(`sku-${row}`))}<br>${spuRiskEscape(color)}</span></label><div class="spu-media-sku-content"><div class="spu-media-score">◉　<b>产品资料评分: 100分</b><small>完善的商品信息可生成多套刊登实例，建议您根据提示优化商品信息哦!</small></div><div class="spu-media-sku-gallery">${spuRiskUpload(`sku-${row}`)}${list.length?list.map(spuRiskCard).join(''):''}</div></div></div>`;
  }).join('');
  if(!store.initialized){store.initialized=true;spuMediaRunDetection('all');}
};
function spuRiskDetectOne(image){
  image.status='检测中';renderSpuMedia();
  setTimeout(()=>{
    if(image.status!=='检测中')return;
    image.detectedAt=new Date();
    const demo=image.demoSample;
    const n=Number(image.id.split('-')[1]);
    if(demo?.suspected){image.status='存疑风险';image.reason=`存疑 ${demo.hits.map(hit=>hit[0]).join('、')} 等标识，未自动处理`;image.location=demo.hits.map(hit=>hit[1]).join('；');renderSpuMedia();return;}
    if(demo&&!demo.hits.length){image.status='未发现';image.reason='未检出风险';image.location='—';renderSpuMedia();return;}
    if(demo||n%5===2||n%7===0){
      image.status='发现商标';
      image.reason=demo?`检出 ${demo.hits.map(hit=>hit[0]).join('、')} 等标识`:'检测到存疑第三方品牌商标，建议核对后使用处理图。';
      image.location=demo?demo.hits.map(hit=>hit[1]).join('；'):(n%2?'图片右上角，约占画面 8%':'产品正面偏下，约占画面 12%');
      renderSpuMedia();
      setTimeout(()=>spuRiskProcess(image),650);
    }else{image.status='未发现';image.reason='本次检测未发现存疑商标。';image.location='—';renderSpuMedia();}
  },550);
}
function spuRiskProcess(image){
  if(image.status!=='发现商标')return;
  image.status='处理中';renderSpuMedia();
  setTimeout(()=>{
    if(image.status!=='处理中')return;
    const demo=image.demoSample;
    image.status='已去除';
    image.processed=demo?.processed||image.original;image.current=image.processed; // 演示图沿用样例素材；真实接入时替换为编辑接口返回图。失败由后台重试，不在页面展示。
    renderSpuMedia();
  },800);
}
function spuMediaRunDetection(scope){
  spuRiskStore().images.filter(image=>!image.sample&&!image.demoSample&&(scope==='all'||image.scope===scope)).forEach(spuRiskDetectOne);
  toast('已提交图片商标检测');
}
function spuRiskStateBanner(image){
  const map={
    '已去除':['ok','当前生效：AI处理图','原图已保留，如处理效果不佳，可切换使用原图。'],
    '使用原图':['warn','当前生效：原图','原图已检出侵权风险，请谨慎使用。'],
    '发现商标':['warn','当前生效：原图','检出风险，可在下方查看检测结果。'],
    '存疑风险':['warn','当前生效：原图','仅检测到存疑风险，未自动处理，请人工核对后决定是否保留原图。'],
    '未发现':['ok','当前生效：原图','未检出风险，原图直接生效。'],
    '检测中':['pending','当前生效：原图','检测中，完成后如检出风险将自动处理。'],
    '待检测':['pending','当前生效：原图','等待检测，完成后自动回填结果。'],
    '处理中':['pending','当前生效：原图','正在生成 AI 处理图，完成后自动生效。']
  };
  const [cls,title,note]=map[image.status]||map['未发现'];
  return `<div class="spu-risk-state ${cls}"><div class="spu-risk-state-head"><span class="spu-risk-state-dot"></span><strong>${title}</strong></div><p>${note}</p></div>`;
}
function spuRiskOpen(id){
  const image=spuRiskImage(id);if(!image)return;
  spuRiskActiveImage=id;
  const processed=!!image.processed;
  const usingProcessed=processed&&image.current===image.processed;
  const sample=spuRiskSample(image);
  const report=sample?window.spuRiskFullReports?.[sample.code]:null;
  const identifier=image.scope==='spu'?activeProductSpu:spuRiskSkuCode(image.scope);
  const identifierLabel=image.scope==='spu'?'SPU 编号':'SKU 编号';
  const metrics=report?.metrics?.length?`<div class="spu-risk-metrics">${report.metrics.map(metric=>{const mv=spuRiskMetricValue(metric.value);return `<div class="${mv.level}"><span>${spuRiskEscape(metric.label)}</span><b>${mv.text}</b></div>`;}).join('')}</div>`:'';
  const hits=sample?.hits?.length?sample.hits:(['未发现','待检测','检测中'].includes(image.status)?[]:[[image.reason||'存疑商标',image.location||'位置待确认']]);
  const riskTypes=[...new Set(hits.map(spuRiskHitType))];
  const stats=spuRiskReportStats(report);
  const riskTypeCount=stats?stats.types:riskTypes.length;
  const riskItemCount=stats?stats.items:hits.length;
  const hasRisk=riskTypeCount>0;
  const suspectTypeCount=stats?stats.suspectTypes:0;
  const suspectItemCount=stats?stats.suspectItems:0;
  const suspectOnly=!hasRisk&&(suspectTypeCount>0||image.status==='存疑风险');
  const pillText=hasRisk?`${riskTypeCount} 类风险 · ${riskItemCount} 处`:(suspectOnly?`${suspectTypeCount||1} 类存疑 · ${suspectItemCount||hits.length} 处`:'未检出风险');
  const pillClass=hasRisk?'hit':(suspectOnly?'suspect':'ok');
  const reportBody=report?.analysis||(report?.summary?`<p>${report.summary}</p>`:'');
  const imageChoice=(kind,label,src,isActive)=>`<div class="spu-risk-image-choice ${isActive?'is-active':''}"><div class="spu-risk-image-choice-head"><b>${label}</b>${isActive?'<span class="spu-risk-current">当前生效</span>':''}</div><button type="button" class="spu-risk-preview" onclick="spuRiskZoomCompare('${id}','${kind}')" aria-label="放大${label}"><img src="${src}" alt="${label}"><span>点击放大</span></button><div class="spu-risk-image-choice-foot">${isActive?'<span class="spu-risk-current-note">当前使用中</span>':`<button type="button" class="spu-risk-choose" onclick="spuRiskRequestUse('${id}','${kind}')">使用${label}</button>`}</div></div>`;
  const comparison=`<div class="spu-risk-comparison ${processed?'':'single'}">${imageChoice('original','原图',image.original,!usingProcessed)}${processed?imageChoice('processed','AI处理图',image.processed,usingProcessed):''}</div>`;
  const detail=document.getElementById('spuMediaDetail');
  detail.innerHTML=`<div class="spu-risk-dialog" role="dialog" aria-modal="false" aria-label="图片风险检测详情">
    <header class="spu-risk-drawer-header"><div><h2>图片侵权风险检测详情</h2><p>检测时间：${spuRiskFormatTime(image.detectedAt)}</p></div><button class="spu-risk-close" onclick="spuRiskClose()" aria-label="关闭">×</button></header>
    <div class="spu-risk-drawer-body">
      <div class="spu-risk-context"><div><span>${identifierLabel}</span><strong>${spuRiskEscape(identifier)}</strong></div><div><span>图片标签</span><strong>${spuRiskEscape(spuRiskImageTag(image))}</strong></div><div><span>来源</span><strong>${image.sample?'供应商图':'上传图片'}</strong></div></div>
      ${spuRiskStateBanner(image)}
      <section class="spu-risk-drawer-section"><h3>图片对比</h3>${comparison}</section>
      <section class="spu-risk-drawer-section"><h3 class="spu-risk-h3-row"><span>原图检测结果</span><span class="spu-risk-count-pill ${pillClass}">${pillText}</span></h3>${metrics?`<div class="spu-risk-result-card">${metrics}</div>`:''}</section>
      <section class="spu-risk-drawer-section"><h3>检测结果</h3>${reportBody?`<div class="spu-risk-analysis spu-risk-analysis-box">${reportBody}</div>`:`<p class="spu-risk-empty">${spuRiskEscape(image.reason||'暂无更详细的检测分析')}</p>`}</section>
    </div>
  </div>`;
  detail.hidden=false;
  const mask=document.getElementById('spuMediaDetailMask');if(mask)mask.hidden=false;
}
function spuRiskClose(){document.getElementById('spuMediaDetail').hidden=true;const mask=document.getElementById('spuMediaDetailMask');if(mask)mask.hidden=true;}
function spuRiskRequestUse(id,kind){const image=spuRiskImage(id);if(!image||kind==='processed'&&!image.processed)return;spuRiskPendingUse={id,kind};document.getElementById('spuRiskConfirmTitle').textContent=kind==='original'?'确认使用原图？':'确认使用 AI 处理图？';document.getElementById('spuRiskConfirmText').textContent=kind==='original'?'原图包含检测出的风险标识。确认后，原图将替换当前生效的 AI 处理图。':'确认后，AI 处理图将替换当前生效的原图。';document.getElementById('spuRiskUseConfirm').hidden=false;}
function spuRiskCancelUse(){document.getElementById('spuRiskUseConfirm').hidden=true;spuRiskPendingUse=null;}
function spuRiskConfirmUse(){const pending=spuRiskPendingUse;if(!pending)return;spuRiskCancelUse();if(pending.kind==='original')spuRiskUseOriginal(pending.id);else spuRiskUseProcessed(pending.id);}
function spuRiskUseOriginal(id){const image=spuRiskImage(id);image.current=null;image.status='使用原图';renderSpuMedia();spuRiskOpen(id);toast('已切回原图，请关注检测出的风险');}
function spuRiskUseProcessed(id){const image=spuRiskImage(id);if(!image.processed)return;image.current=image.processed;image.status='已去除';renderSpuMedia();spuRiskOpen(id);}
let spuRiskUploadScope='spu',spuRiskReplaceId=null;
function spuRiskChooseUpload(scope){spuRiskUploadScope=scope;spuRiskReplaceId=null;document.getElementById('spuMediaFile').click();}
function spuRiskReplace(id){spuRiskReplaceId=id;document.getElementById('spuMediaFile').click();}
spuMediaUpload=function(event){
  const files=[...event.target.files];if(!files.length)return;
  const store=spuRiskStore();
  files.forEach((file,index)=>{
    const src=URL.createObjectURL(file);
    let image=spuRiskReplaceId&&index===0?spuRiskImage(spuRiskReplaceId):null;
    if(image){image.original=src;image.current=null;image.processed=null;image.sample=null;image.demoSample=null;image.revision++;image.reason='';image.location='';}
    else{image={id:`image-${++store.next}`,scope:spuRiskUploadScope,original:src,current:null,processed:null,status:'待检测',reason:'',location:'',revision:1};store.images.push(image);}
    spuRiskDetectOne(image);
  });
  spuRiskReplaceId=null;event.target.value='';toast('图片已变更，正在重新检测');
};
spuMediaDelete=function(){const ids=[...document.querySelectorAll('#spuEditMedia .spu-media-card input:checked')].map(box=>box.closest('.spu-media-card').dataset.imageId);if(!ids.length){toast('请先选择图片');return;}const store=spuRiskStore();store.images=store.images.filter(image=>!ids.includes(image.id));renderSpuMedia();toast('已删除选中图片');};
spuMediaCopy=function(){const ids=[...document.querySelectorAll('#spuMediaSpu .spu-media-card input:checked')].map(box=>box.closest('.spu-media-card').dataset.imageId);if(!ids.length){toast('请先选择 SPU 图片');return;}const store=spuRiskStore();ids.forEach(id=>store.variants.forEach((_,row)=>{const source=spuRiskImage(id);if(!source)return;const image={id:`image-${++store.next}`,scope:`sku-${row}`,original:source.original,current:null,processed:null,status:'待检测',reason:'',location:'',revision:1,detectedAt:null,demoSample:source.sample||source.demoSample||null};store.images.push(image);spuRiskDetectOne(image);}));renderSpuMedia();toast('已复制到 SKU，正在检测新增图片');};
const spuRiskReportSamples=[
  {code:'PLS_33AC',tag:'场景图',name:'翻斗鞋柜营销图',original:'https://imageosscn.oss-cn-shenzhen.aliyuncs.com/mpath/cimage_5be0def77befcd31.jpg',processed:null,hits:[]},
  {code:'PHO_33KJ',tag:'场景图',name:'清洁用品推车',original:'https://imageosscn.oss-cn-shenzhen.aliyuncs.com/mpath/cimage_ba8b4158a2d6408a.jpg',processed:'https://edith-files.oss-cn-shenzhen.aliyuncs.com/edith/gpt_image/711797322702044970.jpg',hits:[['Turtle Wax（龟牌）等','推车上的清洁喷雾罐及瓶装用品','瓶身品牌 Logo、文字与品牌配色']]},
  {code:'NEW_01',tag:'场景图',name:'书架置物架场景',original:'https://imageosscn.oss-cn-shenzhen.aliyuncs.com/178090202659458807.jpg',processed:'https://edith-files.oss-cn-shenzhen.aliyuncs.com/edith/gpt_image/301797322707012862.jpg',hits:[['Marshall','中间置物架第 2 层音箱正前方','手写花体文字商标'],['HP（惠普）','右侧置物架第 3 层打印机中央面板','圆形 hp Logo'],['KINFOLK','中间置物架第 4 层杂志封面','杂志刊名']]},
  {code:'NEW_02',tag:'场景图',name:'卧室床头柜场景',original:'https://imageosscn.oss-cn-shenzhen.aliyuncs.com/6412_1784776197630_63197712.jpg',processed:'https://edith-files.oss-cn-shenzhen.aliyuncs.com/edith/gpt_image/541797322707775104.jpg',hits:[['TADAO ANDO','床头左侧书籍封面与书脊','书名文字'],['Apple','中间手机与平板屏幕','类似 iOS MagSafe 的充电 UI'],['Apple','充电底座旁的智能手表','存疑 Apple Watch 外观与 UI']]},
  {code:'NEW_03',tag:'展示图',name:'书架陈列图 · 主图与特写',original:'https://imageosscn.oss-cn-shenzhen.aliyuncs.com/178090202672291277.jpg',processed:'https://edith-files.oss-cn-shenzhen.aliyuncs.com/edith/gpt_image/661797322732122798.jpg',hits:[['Marshall','主货架第 2 层音箱网罩正中','金属花体徽标'],['Beats by Dre','音箱上方耳机耳罩外侧','圆形 b 图形商标'],['KINFOLK','杂志封面及多个特写','杂志刊名']]},
  {code:'NEW_04',tag:'展示图',name:'Before / After 对比书架',original:'https://imageosscn.oss-cn-shenzhen.aliyuncs.com/178090202661087134.jpg',processed:'https://edith-files.oss-cn-shenzhen.aliyuncs.com/edith/gpt_image/671797322733598692.jpg',keepOriginal:true,hits:[['SAGMEISTER','左图黑色精装书封皮','书名文字'],['Beats by Dr. Dre','右图耳机耳罩外侧','b 图形商标'],['Marshall','右图复古音箱正前方','手写文字商标'],['KINFOLK','右图第 4 层杂志','杂志刊名']]},
  {code:'NEW_05',tag:'细节图',name:'书架静物图',original:'https://imageosscn.oss-cn-shenzhen.aliyuncs.com/178090202626661320.jpg',processed:'https://edith-files.oss-cn-shenzhen.aliyuncs.com/edith/gpt_image/381797322732407622.jpg',hits:[['Marshall','书架第 2 层音箱正中','金色手写铭牌'],['Beats by Dre','同层耳机耳罩外侧','圆形 b Logo'],['KINFOLK','书架第 4 层杂志封面与书脊','杂志刊名']]},
  {code:'SUS_01',tag:'场景图',name:'电视柜场景（四类均存疑）',original:'https://imageosscn.oss-cn-shenzhen.aliyuncs.com/small/e08745b020f601c1b4cfd6a832fc1212.jpg',processed:null,suspected:true,hits:[['存疑墙面浅色小字','右上角电视上方墙面','无法辨认字符'],['存疑机顶盒正面小字','电视下方开放格机顶盒正面','字迹过小模糊'],['存疑电视屏幕风景画面','中央电视屏幕','无法确认是否为版权作品'],['存疑相框内人物照片','电视柜台面右侧小相框','面部细节不足']]}
];
/* 一整行 SKU 图片均为未检出（无角标、无详情），演示正常图片的展示效果 */
const spuRiskCleanSamples=[
  {code:'CLEAN_01',tag:'场景图',name:'卧室长毛地毯场景图',original:'assets/images/risk-samples/rug-01.jpg',processed:null,hits:[]},
  {code:'CLEAN_02',tag:'场景图',name:'卧室床边地毯场景图',original:'assets/images/risk-samples/rug-02.png',processed:null,hits:[]},
  {code:'CLEAN_03',tag:'场景图',name:'客厅沙发地毯场景图',original:'assets/images/risk-samples/rug-03.png',processed:null,hits:[]}
];
