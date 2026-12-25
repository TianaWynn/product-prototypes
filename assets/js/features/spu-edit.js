/* SPU 基本信息编辑：已审核通过且品类变化时，保存前提示并发起审核。 */
const spuEditApprovalState = {'PHK_3E90':false};
let spuEditSaving = false;
const spuEditDefaultCategories = [
  '家居、厨具、家装 > 制热、制冷设备 > 移动空调',
  '家居、厨具、家装 > 大家电 > 空调',
  '玩具和游戏 > 娃娃 > 时装娃娃',
  '玩具和游戏 > 娃娃配件 > 娃娃',
  '家居、厨具、家装 > 家具 > 户外家具',
  '家居、厨具、家装 > 庭院 > 遮阳篷',
  '工具和家居装修 > 电动工具 > 清洁设备',
  '工具和家居装修 > 户外动力设备 > 高压清洗机'
];
function spuEditEffectiveCategory(id){
  return window.categoryReviewProducts?.[id]?.category || spuEditDefaultCategories[0];
}
function spuEditPendingCategory(id){
  return window.categoryReviewRequests?.find(r=>r.spu===id&&r.status==='pending')?.target;
}
function openSpuEditor(id=activeProductSpu){
  const x=getSpu(id);if(!x){toast('未找到该 SPU');return;}
  activeProductSpu=id;
  showSpuEditSection('media');
  renderSpuMedia();
  const categories=window.categoryReviewOptions?.length?window.categoryReviewOptions:spuEditDefaultCategories;
  document.getElementById('spuEditCategory').innerHTML=categories.map(c=>`<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
  document.getElementById('spuEditCode').value=id;
  document.getElementById('spuEditCategory').value=spuEditPendingCategory(id)||spuEditEffectiveCategory(id);
  document.getElementById('spuEditTitle').value=x.title;
  document.getElementById('spuEditRegion').textContent=(x.region||'').split('/').pop().trim()||'—';
  document.getElementById('spuEditRegionBottom').textContent=(x.region||'').split('/').pop().trim()||'—';
  document.getElementById('spuEditSku').textContent=detailSkuCode(x);
  document.getElementById('spuEditSkuBottom').textContent=detailSkuCode(x);
  renderSpuSpec();
  document.getElementById('spuEditConfirm').hidden=true;
  document.getElementById('spuEditSuccess').hidden=true;
  spuEditSaving=false;document.getElementById('spuEditSave').disabled=false;
  App.router.show('spuEdit');window.scrollTo({top:0,behavior:'instant'});
}
const spuMediaState={spu:[],skus:[[],[]]};
function showSpuEditSection(section){
  document.getElementById('spuEditBasic').hidden=section!=='basic';
  document.getElementById('spuEditMedia').hidden=section!=='media';
  document.getElementById('spuEditSpec').hidden=section!=='spec';
  document.querySelectorAll('[data-spu-section]').forEach(button=>button.classList.toggle('active',button.dataset.spuSection===section));
}
const spuEditSkus=[{color:'黑色',region:'欧洲'},{color:'粉色',region:'英国'}];
function spuEditSkuId(sku){return activeProductSpu+'-'+sku.color;}
function spuSpecKey(){return 'spu-spec-v1-'+activeProductSpu;}
function spuSpecRead(){try{return JSON.parse(localStorage.getItem(spuSpecKey())||'{}')}catch(_){return {}}}
function spuSpecRow(label,field,type='text',placeholder='请填写'){
  const control=type==='textarea'?`<textarea data-spec-field="${field}" placeholder="${placeholder}"></textarea>`:type==='select'?`<select data-spec-field="${field}"><option value="">请选择</option>${['CB','LVD','EMC','ERP','GS','PAHS','DGCCRF','LFGB','ROHS','REACH'].map(x=>`<option>${x}</option>`).join('')}</select>`:type==='file'?`<span class="spu-spec-upload"><input data-spec-field="${field}" placeholder="请输入暂无法上传原因或上传文件"><button type="button" onclick="this.nextElementSibling.click()">＋</button><input type="file" accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" hidden onchange="spuSpecFileSelected(this)"></span>`:`<input data-spec-field="${field}" placeholder="${placeholder}">`;
  return `<label class="spu-spec-field"><span>${label}</span>${control}</label>`;
}
function renderSpuSpec(){
  const saved=spuSpecRead();
  document.getElementById('spuSpecSkus').innerHTML=spuEditSkus.map((sku,i)=>`<article class="spu-spec-card" data-sku="${spuEditSkuId(sku)}" data-region="${sku.region}"><button type="button" class="spu-spec-card-toggle" aria-expanded="${i===0}" onclick="spuSpecToggle(this)"><strong>${spuEditSkuId(sku)}　${sku.color}</strong><span>评分：<b>100分</b>　⌄</span></button><div class="spu-spec-body" ${i?'hidden':''}><nav class="spu-spec-tabs"><a href="#spec-performance-${i}">产品性能</a><a href="#spec-logo-${i}">产品标贴</a><a href="#spec-package-${i}">产品包装</a><a href="#spec-cert-${i}">认证信息</a></nav><div class="spu-spec-section" id="spec-performance-${i}"><h3>产品性能</h3><div class="spu-spec-grid">${spuSpecRow('基本功能','basicFunction')}${spuSpecRow('额外功能','extraFunction')}</div></div><div class="spu-spec-section" id="spec-logo-${i}"><h3>产品标贴</h3><div class="spu-spec-grid">${spuSpecRow('产品铭牌图','nameplate','file')}${spuSpecRow('品牌丝印LOGO设计稿','logo','file')}${spuSpecRow('产品警告标','warning','text','超重、防潮、向上、易碎')}</div></div><div class="spu-spec-section" id="spec-package-${i}"><h3>产品包装</h3><div class="spu-spec-grid">${spuSpecRow('产品包装清单','packageList','textarea','1 × 主体\n2 × 进水杆\n1 × 配件包')}<div class="spu-spec-example">示例1：1 × 主体<br>1 × 五金配件包<br>1 × 组装说明书</div>${spuSpecRow('外箱包装图','outerBox','file')}${spuSpecRow('内托/泡沫图','foam','file')}</div></div><div class="spu-spec-section" id="spec-cert-${i}"><h3>认证信息</h3><div class="spu-spec-grid">${spuSpecRow('执行标准','standard')}${spuSpecRow('产品相关认证证书','certificate','file')}${spuSpecRow('产品相关认证','certification','select')}</div></div></div></article>`).join('');
  document.querySelectorAll('.spu-spec-card').forEach((card,i)=>{const data=saved[card.dataset.sku]||saved[spuEditSkus[i].region]||{};card.querySelectorAll('[data-spec-field]').forEach(el=>el.value=data[el.dataset.specField]||'');});
}
function spuSpecCollect(){const data={};document.querySelectorAll('.spu-spec-card').forEach(card=>{const fields={};card.querySelectorAll('[data-spec-field]').forEach(el=>fields[el.dataset.specField]=el.value);data[card.dataset.sku]=fields;});return data;}
function spuSpecToggle(button){const body=button.nextElementSibling;body.hidden=!body.hidden;button.setAttribute('aria-expanded',String(!body.hidden));}
function spuSpecFileSelected(input){const name=input.files[0]?.name;if(!name)return;input.parentElement.querySelector('[data-spec-field]').value=name;}
function spuSpecSave(){localStorage.setItem(spuSpecKey(),JSON.stringify(spuSpecCollect()));toast('产品规格已保存到当前浏览器');}
function spuSpecBatchCopy(){const first=document.querySelector('.spu-spec-card');if(!first)return;const values=[...first.querySelectorAll('[data-spec-field]')].map(el=>el.value);document.querySelectorAll('.spu-spec-card').forEach((card,i)=>{if(!i)return;card.querySelectorAll('[data-spec-field]').forEach((el,j)=>el.value=values[j]);});toast('已复制到其他区域');}
function spuSpecBatchSet(){const value=prompt('输入要批量设置的执行标准');if(value===null)return;document.querySelectorAll('.spu-spec-card [data-spec-field="standard"]').forEach(el=>el.value=value);toast('已批量设置执行标准');}
function spuSpecImport(){toast('演示原型暂不支持文件导入');}
function spuSpecFilter(){const region=document.getElementById('spuSpecRegionFilter').value;document.querySelectorAll('.spu-spec-card').forEach(card=>card.hidden=!!region&&card.dataset.region!==region);}
function spuMediaCard(src,index,scope){
  return `<div class="spu-media-card"><div class="spu-media-photo"><input type="checkbox" aria-label="选择图片 ${index+1}"><img src="${src}" alt="产品图片 ${index+1}"><span>${index<3?'800*800':'1200*1500'}</span></div><div class="spu-media-meta"><small>标签</small><b>${['白底图','尺寸图','功能图','展示图','场景图','细节图'][index%6]}</b></div><div class="spu-media-meta"><small>来源</small><b>${index<5?'供应商图':'竞品图'}</b></div></div>`;
}
function spuMediaUploadCard(){return `<button type="button" class="spu-media-upload" onclick="document.getElementById('spuMediaFile').click()"><span>＋</span>上传图片</button>`;}
function renderSpuMedia(){
  const product=getSpu(activeProductSpu);
  const base=product?.img||0;
  const images=spuMediaState.spu.length?spuMediaState.spu:Array.from({length:13},(_,i)=>thumbs[(base+i)%thumbs.length]);
  document.getElementById('spuMediaSpu').innerHTML=spuMediaUploadCard()+images.map((src,i)=>spuMediaCard(src,i,'spu')).join('');
  document.getElementById('spuMediaSkus').innerHTML=spuEditSkus.map((sku,row)=>`<div class="spu-media-sku"><label><input type="checkbox"> <span>${spuEditSkuId(sku)}<br>${sku.color}</span></label><div class="spu-media-sku-content"><div class="spu-media-score">◉　<b>产品资料评分: 100分</b><small>完善的商品信息可生成多套刊登实例，建议您根据提示优化商品信息哦!</small></div><div class="spu-media-sku-gallery">${spuMediaUploadCard()}${(spuMediaState.skus[row].length?spuMediaState.skus[row]:images.slice(row*2,row*2+7)).map((src,i)=>spuMediaCard(src,i,'sku')).join('')}</div></div></div>`).join('');
}
function spuMediaSelectAll(checked){document.querySelectorAll('#spuEditMedia input[type=checkbox]').forEach(box=>box.checked=checked);}
function spuMediaDelete(){const selected=document.querySelectorAll('#spuEditMedia .spu-media-card input:checked');if(!selected.length){toast('请先选择图片');return;}selected.forEach(box=>box.closest('.spu-media-card').remove());toast('已删除选中图片');}
function spuMediaBatchTag(){if(!document.querySelector('#spuEditMedia .spu-media-card input:checked')){toast('请先选择图片');return;}document.querySelectorAll('#spuEditMedia .spu-media-card input:checked').forEach(box=>box.closest('.spu-media-card').querySelector('.spu-media-meta b').textContent='展示图');toast('已批量设置标签');}
function spuMediaBatchSource(){if(!document.querySelector('#spuEditMedia .spu-media-card input:checked')){toast('请先选择图片');return;}document.querySelectorAll('#spuEditMedia .spu-media-card input:checked').forEach(box=>box.closest('.spu-media-card').querySelectorAll('.spu-media-meta b')[1].textContent='供应商图');toast('已批量设置来源');}
function spuMediaCopy(){const selected=[...document.querySelectorAll('#spuMediaSpu .spu-media-card input:checked')].map(box=>box.closest('.spu-media-card').querySelector('img').src);if(!selected.length){toast('请先选择 SPU 图片');return;}spuMediaState.skus[0].push(...selected);spuMediaState.skus[1].push(...selected);renderSpuMedia();toast('已复制到 SKU 图片');}
function spuMediaUpload(event){const files=[...event.target.files];if(!files.length)return;files.forEach(file=>spuMediaState.spu.push(URL.createObjectURL(file)));renderSpuMedia();toast(`已添加 ${files.length} 张图片`);event.target.value='';}
function saveSpuEditor(){
  if(spuEditSaving)return;
  if(typeof window.submitSpuEditChange!=='function'){toast('品类审核页面未就绪，请稍后重试');return;}
  const category=document.getElementById('spuEditCategory').value;
  const title=document.getElementById('spuEditTitle').value.trim();
  if(!category||!title){toast('请填写产品品类和中文标题');return;}
  spuEditSaving=true;document.getElementById('spuEditSave').disabled=true;
  document.getElementById('spuEditConfirm').hidden=true;
  window.submitSpuEditChange({spu:activeProductSpu,title,category,approved:spuEditApprovalState[activeProductSpu]!==false});
}
function handleSpuEditSaveResult(result){
  if(!spuEditSaving||result.spu!==activeProductSpu)return;
  spuEditSaving=false;document.getElementById('spuEditSave').disabled=false;
  if(!result.ok){toast(result.message||'保存失败');return;}
  const x=getSpu(activeProductSpu);
  if(x)x.title=document.getElementById('spuEditTitle').value.trim();
  renderTable();
  document.getElementById('spuEditSuccess').hidden=false;
  document.getElementById('spuEditSuccessDetail').focus();
}
document.getElementById('spuEditForm').addEventListener('submit',event=>{
  event.preventDefault();if(spuEditSaving)return;
  const changed=document.getElementById('spuEditCategory').value!==spuEditEffectiveCategory(activeProductSpu);
  const approved=spuEditApprovalState[activeProductSpu]!==false;
  const pending=spuEditPendingCategory(activeProductSpu);
  const newRequest=changed&&(!pending||document.getElementById('spuEditCategory').value!==pending);
  if(approved&&newRequest){
    const title=document.getElementById('spuEditConfirmTitle');
    const message=document.getElementById('spuEditConfirmMessage');
    title.textContent='保存提示';
    message.textContent=pending?'当前 SPU 已审核通过，且已有一条品类修改正在审核中。保存后，本次修改会重新提交审核，原待审核申请将自动取消，是否继续保存？':'当前 SPU 已审核通过，保存后将发起品类变更审核；审核通过前，产品仍显示原品类，是否继续保存？';
    document.getElementById('spuEditConfirm').hidden=false;
    document.getElementById('spuEditContinueSave').focus();
    return;
  }
  saveSpuEditor();
});
document.getElementById('spuEditCancelConfirm').addEventListener('click',()=>document.getElementById('spuEditConfirm').hidden=true);
document.getElementById('spuEditContinueSave').addEventListener('click',saveSpuEditor);
document.getElementById('spuEditConfirm').addEventListener('click',event=>{if(event.target===event.currentTarget)event.currentTarget.hidden=true;});
document.getElementById('spuEditSuccessClose').addEventListener('click',()=>document.getElementById('spuEditSuccess').hidden=true);
document.getElementById('spuEditSuccessDetail').addEventListener('click',()=>{document.getElementById('spuEditSuccess').hidden=true;navigateToProduct(activeProductSpu);});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){document.getElementById('spuEditConfirm').hidden=true;document.getElementById('spuEditSuccess').hidden=true;}});
