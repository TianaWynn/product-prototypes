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
function openSpuEditor(id=activeProductSpu){
  const x=getSpu(id);if(!x){toast('未找到该 SPU');return;}
  activeProductSpu=id;
  const categories=window.categoryReviewOptions?.length?window.categoryReviewOptions:spuEditDefaultCategories;
  document.getElementById('spuEditCategory').innerHTML=categories.map(c=>`<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
  document.getElementById('spuEditCode').value=id;
  document.getElementById('spuEditCategory').value=spuEditEffectiveCategory(id);
  document.getElementById('spuEditTitle').value=x.title;
  document.getElementById('spuEditRegion').textContent=(x.region||'').split('/').pop().trim()||'—';
  document.getElementById('spuEditRegionBottom').textContent=(x.region||'').split('/').pop().trim()||'—';
  document.getElementById('spuEditSku').textContent=detailSkuCode(x);
  document.getElementById('spuEditSkuBottom').textContent=detailSkuCode(x);
  document.getElementById('spuEditConfirm').hidden=true;
  spuEditSaving=false;document.getElementById('spuEditSave').disabled=false;
  App.router.show('spuEdit');window.scrollTo({top:0,behavior:'instant'});
}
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
  renderTable();navigateToProduct(activeProductSpu);toast(result.message);
}
document.getElementById('spuEditForm').addEventListener('submit',event=>{
  event.preventDefault();if(spuEditSaving)return;
  const changed=document.getElementById('spuEditCategory').value!==spuEditEffectiveCategory(activeProductSpu);
  const approved=spuEditApprovalState[activeProductSpu]!==false;
  if(changed&&approved){
    document.getElementById('spuEditConfirm').hidden=false;
    document.getElementById('spuEditContinueSave').focus();
    return;
  }
  saveSpuEditor();
});
document.getElementById('spuEditCancelConfirm').addEventListener('click',()=>document.getElementById('spuEditConfirm').hidden=true);
document.getElementById('spuEditContinueSave').addEventListener('click',saveSpuEditor);
document.getElementById('spuEditConfirm').addEventListener('click',event=>{if(event.target===event.currentTarget)event.currentTarget.hidden=true;});
document.addEventListener('keydown',event=>{if(event.key==='Escape')document.getElementById('spuEditConfirm').hidden=true;});
