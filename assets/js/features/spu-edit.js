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
  showSpuEditSection('basic');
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
  document.getElementById('spuEditConfirm').hidden=true;
  document.getElementById('spuEditSuccess').hidden=true;
  spuEditSaving=false;document.getElementById('spuEditSave').disabled=false;
  App.router.show('spuEdit');window.scrollTo({top:0,behavior:'instant'});
}
const spuMediaState={spu:[],skus:[[],[]]};
function showSpuEditSection(section){
  document.getElementById('spuEditBasic').hidden=section!=='basic';
  document.getElementById('spuEditMedia').hidden=section!=='media';
  document.querySelectorAll('[data-spu-section]').forEach(button=>button.classList.toggle('active',button.dataset.spuSection===section));
}
function spuMediaCard(src,index,scope){
  return `<div class="spu-media-card"><div class="spu-media-photo"><input type="checkbox" aria-label="选择图片 ${index+1}"><img src="${src}" alt="产品图片 ${index+1}"><span>${index<3?'800*800':'1200*1500'}</span></div><div class="spu-media-meta"><small>标签</small><b>${['白底图','尺寸图','功能图','展示图','场景图','细节图'][index%6]}</b></div><div class="spu-media-meta"><small>来源</small><b>${index<5?'供应商图':'竞品图'}</b></div></div>`;
}
function spuMediaUploadCard(){return `<button type="button" class="spu-media-upload" onclick="document.getElementById('spuMediaFile').click()"><span>＋</span>上传图片</button>`;}
function renderSpuMedia(){
  const product=getSpu(activeProductSpu);
  const base=product?.img||0;
  const images=spuMediaState.spu.length?spuMediaState.spu:Array.from({length:13},(_,i)=>thumbs[(base+i)%thumbs.length]);
  document.getElementById('spuMediaSpu').innerHTML=spuMediaUploadCard()+images.map((src,i)=>spuMediaCard(src,i,'spu')).join('');
  document.getElementById('spuMediaSkus').innerHTML=['黑色','粉色'].map((color,row)=>`<div class="spu-media-sku"><label><input type="checkbox"> <span>${activeProductSpu||'PBC_3394WVL'}<br>${color}</span></label><div class="spu-media-sku-content"><div class="spu-media-score">◉　<b>产品资料评分: 100分</b><small>完善的商品信息可生成多套刊登实例，建议您根据提示优化商品信息哦!</small></div><div class="spu-media-sku-gallery">${spuMediaUploadCard()}${(spuMediaState.skus[row].length?spuMediaState.skus[row]:images.slice(row*2,row*2+7)).map((src,i)=>spuMediaCard(src,i,'sku')).join('')}</div></div></div>`).join('');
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
