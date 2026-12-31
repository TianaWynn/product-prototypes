/* features/product-detail.js — 产品详情视图、SKU 变体、跨区域/相似品关联、SKU 关联管理。*/
/* 视图跳转统一走 App.router（见 core/router.js）。 */
function navigateToProduct(id){
  const x=getSpu(id); if(!x){toast('未找到该 SPU');return;}
  activeProductSpu=id;
  App.router.show('product');
  closeModal();
  renderProductDetail(id);
  window.scrollTo({top:0,behavior:'instant'});
}
function goProject(){
  if(typeof showProjectDetail==='function'){showProjectDetail(window.__lastProject || null);return;}
  App.router.show('project');
  closeModal();
  window.scrollTo({top:0,behavior:'instant'});
}
function detailSkuCode(item){
  // The SKU suffixes below are demo identifiers; not source-system records.
  const suffixes={'PHK_3ES4':'QX5Q','PHK_3ERY':'4R9N','PHK_3ERV':'6H3D','PHK_3ERU':'7K2M','PHK_3ERT':'5P8A','PHK_3EPQ':'9C4V'};
  return item.id+(suffixes[item.id]||'QX5Q');
}
function variantDesc(item){
  const reg=(item.region||'').split('/').pop().trim()||'区域待确认';
  const title=item.title||'';
  const features=[title.includes('WIFI')||title.includes('WiFi')?'带 WiFi':'',title.includes('制热')?'制热款':''].filter(Boolean);
  return '白色 · '+reg+(features.length?' · '+features.join(' / '):'');
}
function detailMembersFor(item){
  if(item.group&&groupInfo[item.group])return groupInfo[item.group].members.map(getSpu).filter(Boolean);
  return [];
}
function compactSalePills(countries){
  if(!countries.length)return '<span class="country-pill no">暂无可售</span>';
  const shown=countries.slice(0,3).map(c=>`<span class="country-pill">${c}</span>`).join('');
  return shown+(countries.length>3?`<span class="country-pill more">+${countries.length-3} 可售</span>`:'');
}
function renderProductCategoryReview(id){
  const record=window.categoryReviewProducts && window.categoryReviewProducts[id];
  const category=document.getElementById('productEffectiveCategory');
  const badge=document.getElementById('productCategoryReviewBadge');
  if(category){category.textContent=record?.category || '家居、厨具、家装 > 制热、制冷设备 > 移动空调';category.title=category.textContent;}
  if(badge){
    // 只有「待审核」需要在详情页提示；已通过/已驳回属于审批记录，统一归品类审核列表
    const pending=(window.categoryReviewRequests || [])
      .filter(r=>r.spu===id&&r.status==='pending')
      .sort((a,b)=>(b.submittedAt||'').localeCompare(a.submittedAt||''))[0];
    if(!pending){
      badge.hidden=true;
      badge.textContent='';
      badge.className='category-review-badge';
      badge.title='';
      badge.removeAttribute('aria-label');
      return;
    }
    const shortCat=path=>String(path||'').split('>').pop().trim();
    badge.hidden=false;
    badge.textContent='变更待审';
    badge.className='category-review-badge pending';
    badge.title='品类变更待审核：申请调整为 '+shortCat(pending.target)+'，点击查看待审核申请';
    badge.setAttribute('aria-label',badge.title);
  }
}
function renderProductDetail(id){
  const x=getSpu(id); if(!x)return;
  activeProductSpu=id;
  const sku=detailSkuCode(x);
  document.getElementById('productCrumbSpu').textContent=x.id;
  document.getElementById('productCrumbSku').textContent=sku;
  document.getElementById('productSkuTitle').textContent='SKU:'+sku;
  document.getElementById('productTitleMini').textContent=x.title;
  document.getElementById('productHeroImage').src=thumbs[x.img];
  document.getElementById('productHeroImage').alt='模拟商品图 '+x.id;
  document.getElementById('productPurchasePrice').textContent=x.purchase;
  document.getElementById('productAttrSummary').textContent='color：White  region：'+((x.region||'').split('/').pop().trim()||'待确认');
  document.getElementById('detailSpuId').textContent=x.id;
  document.getElementById('detailSpuTitle').textContent=x.title;
  const handling=window.duplicateDeveloperHandlingStatus?.(id);
  const approvalBadge=document.getElementById('productApprovalBadge');
  approvalBadge.textContent=handling==='pending'||handling==='continued'?'计划部待审':handling==='withdrawn'?'已撤回':spuEditApprovalState[id]===false?'SPU待审核':'产品审核通过';
  approvalBadge.className='badge '+(handling==='pending'||handling==='continued'?'badge-primary':handling==='withdrawn'?'badge-info':'badge-success');
  renderProductCategoryReview(id);
  const members=detailMembersFor(x);
  // Region availability reflects mock sample values only.
  const region=x.region||'';
  let pillHTML='';
  const countries=['美国','加拿大','墨西哥','德国','西班牙','法国','意大利','波兰','英国','日本','韩国','东南亚','中东','澳洲'];
  const availableCountries=[];
  countries.forEach(c=>{
    let cls='no';
    if((region.includes('英国')||region.includes('英规'))&&c==='英国')cls='';
    else if((region.includes('欧规')||region.includes('德国')||region.includes('欧洲'))&&['德国','西班牙','法国','意大利','波兰'].includes(c))cls='';
    else if((region.includes('美国')||region.includes('美规'))&&c==='美国')cls='';
    if(!cls)availableCountries.push(c);
    pillHTML+=`<span class="country-pill ${cls}">${c} ${cls?'不可售':'可售'}</span>`;
  });
  document.getElementById('specSalePills').innerHTML=compactSalePills(availableCountries);
  document.getElementById('totalSalePills').innerHTML=compactSalePills(availableCountries);
  document.getElementById('bottomCountryPills').innerHTML=pillHTML;
  const strip=document.getElementById('productVariantStrip');
  const stripCards=(members.length?members:[x]).map(m=>`<div class="variant-card ${m.id===id?'active':''}" role="button" tabindex="0" onclick="navigateToProduct('${m.id}')" onkeydown="if(event.key==='Enter')navigateToProduct('${m.id}')"><img src="${thumbs[m.img]}" alt="商品图"><div><div class="variant-id">${detailSkuCode(m)}</div><div class="variant-desc">${escapeHtml(variantDesc(m))}</div><div class="variant-sub">${m.id} · ${m.id===id?'当前 SKU':'查看该区域产品'}</div></div></div>`).join('');
  strip.innerHTML=`<button class="variant-arrow" onclick="toast('演示：向左切换区域 SKU')">‹</button>${stripCards}<button class="variant-arrow" onclick="toast('演示：向右切换区域 SKU')">›</button>`;
}

// 产品详情：同 SPU SKU 按非区域属性自动对应；跨 SPU SKU 由开发在已关联的 SPU 中维护。
let activeSkuCode = 'PHK_3ES4QX5Q';
let productRelationTab = 'country';
// 仅存开发手动选择的 SKU 对应；关联 SPU 不会自动写入这里。
const skuMappingBySku = {};
let skuManagerSearch = '';
let skuManagerPicked = new Set();
let skuManagerScope = 'same';
let productRelationManagerTab = 'spu';
let productSpuPickerOpen = false;
let productSpuRemoval = '';

function normalizedRegion(item){
  const r=(item?.region||'').split('/').pop().trim();
  if(/英|british|uk/i.test(r)) return '英规';
  if(/欧|europe|germany|france|italy|poland|spain/i.test(r)) return '欧规';
  if(/美|america|united states|us standard/i.test(r)) return '美规';
  if(/日|japan/i.test(r)) return '日规';
  if(/韩|korea/i.test(r)) return '韩规';
  if(/澳|australia/i.test(r)) return '澳规';
  return r||'待确认';
}
function productCoreAttrs(item){
  const t=(item?.title||'').toLowerCase();
  const btu=(t.match(/\b\d{4,5}\s*btu\b/i)||[])[0]?.replace(/\s+/g,'').toUpperCase()||'未知';
  return {
    btu,
    wifi:/wi\s*-?\s*fi/i.test(t),
    heating:/制热|冷暖/.test(t),
    cooling:/制冷|冷暖/.test(t)
  };
}
function countryTextForRegion(region){
  if(region==='英规') return '英国';
  if(region==='欧规') return '德国、西班牙、法国、意大利、波兰';
  if(region==='美规') return '美国';
  if(region==='日规') return '日本';
  if(region==='韩规') return '韩国';
  if(region==='澳规') return '澳洲';
  return '待确认';
}
function regionEnglish(region){
  return ({'英规':'British standard','欧规':'European standard','美规':'American standard','日规':'Japanese standard','韩规':'Korean standard','澳规':'Australian standard'})[region]||region;
}
function skuVariantsForSpu(item){
  const baseRegion=normalizedRegion(item);
  const baseCode=detailSkuCode(item);
  const attrs=productCoreAttrs(item);
  const titleForRegion=region=>(item.title||'产品').replaceAll(baseRegion,region);
  const white=[{code:baseCode,spu:item.id,parent:item,color:'白色',region:baseRegion,title:titleForRegion(baseRegion),attrs}];
  // 首个 SPU 的演示 SKU：仅区域属性不同的白色款会自动关联。
  if(item.id==='PHK_3ES4') white.push(
    {code:'PHK_3ES4M6US',spu:item.id,parent:item,color:'白色',region:'美规',title:titleForRegion('美规'),attrs},
    {code:'PHK_3ES4E8EU',spu:item.id,parent:item,color:'白色',region:'欧规',title:titleForRegion('欧规'),attrs},
    {code:'PHK_3ES4A4AU',spu:item.id,parent:item,color:'白色',region:'澳规',title:titleForRegion('澳规'),attrs}
  );
  // 黑色样例用于演示颜色不同不自动关联；黑色款之间仍可按区域差异自动识别。
  const blackRegion=baseRegion==='英规'?'欧规':baseRegion==='欧规'?'英规':'欧规';
  white.push({code:item.id+'BK7H',spu:item.id,parent:item,color:'黑色',region:blackRegion,title:titleForRegion(blackRegion),attrs});
  if(item.id==='PHK_3ES4') white.push({code:'PHK_3ES4BK9US',spu:item.id,parent:item,color:'黑色',region:'美规',title:titleForRegion('美规'),attrs});
  return white.sort((a,b)=>{
    const order={'美规':0,'欧规':1,'英规':2};
    if(a.color!==b.color) return a.color==='白色'?-1:1;
    return (order[a.region]??9)-(order[b.region]??9);
  });
}
function findSkuRecord(code){
  if(!code) return null;
  for(const item of spuData){
    const found=skuVariantsForSpu(item).find(s=>s.code===code);
    if(found)return found;
  }
  return null;
}
function activeSkuRecord(item=getSpu(activeProductSpu)){
  if(!item)return null;
  let record=skuVariantsForSpu(item).find(s=>s.code===activeSkuCode);
  if(!record){activeSkuCode=detailSkuCode(item);record=skuVariantsForSpu(item).find(s=>s.code===activeSkuCode)}
  return record||null;
}
function skuCompatible(current,candidate){
  if(!current||!candidate||current.code===candidate.code)return false;
  if(current.region===candidate.region)return false;
  const a=current.attrs||productCoreAttrs(current.parent), b=candidate.attrs||productCoreAttrs(candidate.parent);
  const keys=new Set([...Object.keys(a),...Object.keys(b)]);
  return current.color===candidate.color && [...keys].every(key=>a[key]===b[key]);
}
function autoSameSpuSkus(current){
  const item=getSpu(current?.spu); if(!item||!current)return [];
  return skuVariantsForSpu(item).filter(s=>skuCompatible(current,s));
}
function sameSpuCandidates(current){
  const item=getSpu(current?.spu); if(!item||!current)return [];
  // 历史数据可能未把区域放在标准字段中，手动维护时仍需列出同 SPU 的其他 SKU。
  return skuVariantsForSpu(item).filter(s=>s.code!==current.code);
}
function crossSpuCandidates(current){
  const item=getSpu(current?.spu||activeProductSpu); if(!item||!current)return [];
  if(!item.group||!groupInfo[item.group])return [];
  return detailMembersFor(item).filter(m=>m.id!==item.id)
    .flatMap(m=>skuVariantsForSpu(m));
}
function selectCurrentSku(code){
  const rec=findSkuRecord(code);
  if(!rec||rec.spu!==activeProductSpu)return;
  activeSkuCode=code;
  renderProductDetail(activeProductSpu);
}
function navigateToSku(spuId,skuCode){
  const rec=findSkuRecord(skuCode);
  if(!rec||rec.spu!==spuId){navigateToProduct(spuId);return;}
  activeProductSpu=spuId;activeSkuCode=skuCode;
  App.router.show('product');
  closeModal();renderProductDetail(spuId);window.scrollTo({top:0,behavior:'instant'});
}
navigateToProduct = function(id){
  const x=getSpu(id); if(!x){toast('未找到该 SPU');return;}
  activeProductSpu=id;activeSkuCode=detailSkuCode(x);productRelationTab='country';
  App.router.show('product');
  closeModal();renderProductDetail(id);window.scrollTo({top:0,behavior:'instant'});
};

function skuAttributeText(s){
  return '颜色：'+s.color+'　区域：'+s.region;
}
function renderSkuRelationRows(current){
  if(!current)return '';
  const item=getSpu(current.spu);
  const auto=autoSameSpuSkus(current);
  const members=item.group&&groupInfo[item.group]
    ?detailMembersFor(item).filter(m=>m.id!==item.id):[];
  const mapped=new Set(skuMappingBySku[current.code]||[]);
  function relationRow(member,sku,type){
    return `<tr>
      <td><img class="relation-thumb" src="${thumbs[member.img]}" alt="${escapeHtml(member.id)} 主图"></td>
      <td>${sku?`<a class="sku-code" onclick="navigateToSku('${member.id}','${sku.code}')">${escapeHtml(sku.code)}</a>`:'—'}</td>
      <td><a class="spu-code" onclick="navigateToProduct('${member.id}')">${escapeHtml(member.id)}</a></td>
      <td class="relation-title-cell" title="${escapeHtml(sku?.title||member.title)}">${escapeHtml(sku?.title||member.title)}</td>
      <td>${sku?escapeHtml(skuAttributeText(sku)):'—'}</td>
      <td>${type}</td></tr>`;
  }
  const autoCodes=new Set(auto.map(s=>s.code));
  const autoRows=auto.map(s=>relationRow(item,s,'同 SPU'));
  const manualSameRows=sameSpuCandidates(current).filter(s=>mapped.has(s.code)&&!autoCodes.has(s.code))
    .map(s=>relationRow(item,s,'同 SPU'));
  const crossRows=members.flatMap(member=>{
    const linked=skuVariantsForSpu(member).filter(s=>mapped.has(s.code));
    return linked.map(s=>relationRow(member,s,'跨 SPU'));
  });
  const rows=[...autoRows,...manualSameRows,...crossRows];
  return `<div class="relation-table-wrap"><table class="country-table country-relation-table">
    <colgroup><col style="width:68px"><col style="width:150px"><col style="width:125px"><col><col style="width:190px"><col style="width:110px"></colgroup>
    <thead><tr><th>主图</th><th>SKU</th><th>SPU</th><th>标题</th><th>SKU 属性</th><th>关联类型</th></tr></thead>
    <tbody>${rows.join('')}</tbody></table></div>`;
}

function renderSimilarSpuRows(item){
  const list=similarSpuRelations[item.id]||[];
  const rows=list.map(x=>`<tr><td><span class="similar-spu" onclick="toast('示意：相似品名单由中台导入，本页面仅展示')">${x.spu}</span></td><td><img class="similar-thumb" src="${thumbs[x.img||0]}" alt="SPU图片"></td><td>${escapeHtml(x.title)}</td></tr>`).join('');
  return `<div class="readonly-tip">相似品为已维护关联关系的 SPU，在重复开品检测时将直接过滤，不再进入重复判断。该关联关系由其他中台提供名单并导入系统，本页面仅展示，不支持维护。</div><div style="overflow-x:auto"><table class="similar-table"><colgroup><col style="width:180px"><col style="width:120px"><col></colgroup><thead><tr><th>SPU</th><th>SPU图片</th><th>标题</th></tr></thead><tbody>${rows||'<tr><td colspan="3" class="empty">暂无相似品关联数据</td></tr>'}</tbody></table></div><div class="similar-note">示意数据：相似品关联组来自外部中台名单导入，仅用于详情展示及重复开品过滤。</div>`;
}
function switchRelationTab(tab){
  productRelationTab=tab;
  renderRelationModule();
}
function hasConfirmedSkuRelation(current){
  if(!current)return false;
  if(autoSameSpuSkus(current).length)return true;
  const mapped=new Set(skuMappingBySku[current.code]||[]);
  return sameSpuCandidates(current).some(s=>mapped.has(s.code)) ||
    crossSpuCandidates(current).some(s=>mapped.has(s.code));
}
function renderRelationModule(){
  const item=getSpu(activeProductSpu); if(!item) return;
  const current=activeSkuRecord(item);
  const hasCountry=hasConfirmedSkuRelation(current);
  const hasSimilar=(similarSpuRelations[item.id]||[]).length>0;
  const module=document.getElementById('countryModule');
  module.style.display=hasCountry||hasSimilar?'':'none';
  if(!hasCountry&&!hasSimilar)return;
  if(productRelationTab==='country'&&!hasCountry)productRelationTab='similar';
  if(productRelationTab==='similar'&&!hasSimilar)productRelationTab='country';
  const countryTab=document.getElementById('countryTabCountry');
  const similarTab=document.getElementById('countryTabSimilar');
  if(countryTab){countryTab.style.display=hasCountry?'':'none';countryTab.classList.toggle('active',productRelationTab==='country');}
  if(similarTab){similarTab.style.display=hasSimilar?'':'none';similarTab.classList.toggle('active',productRelationTab==='similar');}
  if(productRelationTab==='similar'){
    document.getElementById('countryModuleBody').innerHTML=renderSimilarSpuRows(item);
  }else{
    document.getElementById('countryModuleBody').innerHTML=renderSkuRelationRows(current);
  }
}

const originalRenderProductDetail = renderProductDetail;
renderProductDetail = function(id){
  // 复用既有产品详情主体，只重绘 SKU 卡片和新增的“不同国家产品”关系区。
  originalRenderProductDetail(id);
  const item=getSpu(id); if(!item)return;
  activeProductSpu=id;
  const current=activeSkuRecord(item); if(!current)return;
  document.getElementById('productCrumbSpu').textContent=item.id;
  document.getElementById('productCrumbSku').textContent=current.code;
  document.getElementById('productSkuTitle').textContent='SKU:'+current.code;
  document.getElementById('productAttrSummary').textContent=skuAttributeText(current);
  // 可售国家展示跟随当前选中的 SKU 区域；顶部 SKU 卡片始终属于当前 SPU。
  const region=current.region, allCountries=['美国','加拿大','墨西哥','德国','西班牙','法国','意大利','波兰','英国','日本','韩国','东南亚','中东','澳洲'];
  const available=new Set(countryTextForRegion(region).split('、'));
  const pills=allCountries.map(c=>`<span class="country-pill ${available.has(c)?'':'no'}">${c} ${available.has(c)?'可售':'不可售'}</span>`).join('');
  const summary=compactSalePills(allCountries.filter(c=>available.has(c)));
  document.getElementById('specSalePills').innerHTML=summary;
  document.getElementById('totalSalePills').innerHTML=summary;
  document.getElementById('bottomCountryPills').innerHTML=pills;
  const variants=skuVariantsForSpu(item);
  const strip=document.getElementById('productVariantStrip');
  const cards=variants.map(s=>`<div class="variant-card ${s.code===current.code?'active':''}" role="button" tabindex="0" onclick="selectCurrentSku('${s.code}')" onkeydown="if(event.key==='Enter')selectCurrentSku('${s.code}')">
    <img src="${thumbs[item.img]}" alt="商品图"><div><div class="variant-id">${s.code}</div><div class="variant-desc">${s.color} · ${s.region}</div><div class="variant-sub">${item.id}${s.code===current.code?' · 当前 SKU':''}</div></div></div>`).join('');
  strip.innerHTML=cards?`<button class="variant-arrow" onclick="toast('当前列表只切换 ${item.id} 下的 SKU')">‹</button>${cards}<button class="variant-arrow" onclick="toast('当前列表只切换 ${item.id} 下的 SKU')">›</button>`:`<div class="empty">当前 SPU 暂无可展示的 SKU</div>`;
  renderRelationModule();
};

function productRelationManagerTabs(){
  return `<div class="product-relation-manager-tabs" role="tablist" aria-label="关联层级">
    <button type="button" role="tab" aria-selected="${productRelationManagerTab==='spu'}" class="${productRelationManagerTab==='spu'?'active':''}" onclick="switchProductRelationManagerTab('spu')">SPU 关联</button>
    <button type="button" role="tab" aria-selected="${productRelationManagerTab==='sku'}" class="${productRelationManagerTab==='sku'?'active':''}" onclick="switchProductRelationManagerTab('sku')">SKU 关联</button></div>`;
}
function openProductRelationManager(tab='spu'){
  const item=getSpu(activeProductSpu);if(!item)return;
  productRelationManagerTab=tab;
  productSpuRemoval='';
  productSpuPickerOpen=!detailMembersFor(item).some(member=>member.id!==item.id);
  relationBaseSpu=item.id;
  relationSelectedSpus=new Set();
  skuManagerScope='same';
  skuManagerSearch='';
  const current=activeSkuRecord(item);
  skuManagerPicked=new Set(current?skuMappingBySku[current.code]||[]:[]);
  if(tab==='sku')renderSkuRelationManager();else renderProductSpuManager();
}
function openSkuRelationManager(){openProductRelationManager('sku')}
function switchProductRelationManagerTab(tab){
  productRelationManagerTab=tab;
  if(tab==='sku')renderSkuRelationManager();else renderProductSpuManager();
}
function toggleProductSpuPicker(){
  productSpuPickerOpen=!productSpuPickerOpen;
  relationSelectedSpus=new Set();
  renderProductSpuManager();
}
function affectedCrossSkuCount(memberId,baseId){
  const base=getSpu(baseId),group=base?.group&&groupInfo[base.group];
  if(!group)return 0;
  const others=new Set(group.members.filter(id=>id!==memberId));
  return Object.entries(skuMappingBySku).reduce((count,[code,linked])=>{
    if(findSkuRecord(code)?.spu!==memberId)return count;
    return count+linked.filter(target=>others.has(findSkuRecord(target)?.spu)).length;
  },0);
}
function requestProductSpuUnlink(id){productSpuRemoval=id;renderProductSpuManager()}
function cancelProductSpuUnlink(){productSpuRemoval='';renderProductSpuManager()}
function confirmProductSpuUnlink(id){
  productSpuRemoval='';
  unlinkSpu(id,activeProductSpu,'product');
}
function renderProductSpuManager(){
  const item=getSpu(activeProductSpu);if(!item)return;
  productRelationManagerTab='spu';
  relationBaseSpu=item.id;
  const members=detailMembersFor(item).filter(member=>member.id!==item.id);
  if(!members.length)productSpuPickerOpen=true;
  const linked=members.map(member=>`<div class="product-spu-linked-row">
    <img src="${thumbs[member.img]}" alt="${escapeHtml(member.id)} 主图"><strong>${escapeHtml(member.id)}</strong>
    <span class="product-spu-linked-title" title="${escapeHtml(member.title)}">${escapeHtml(member.title)}</span>
    <span>${escapeHtml(member.region||'区域未填写')}</span>
    <button type="button" class="btn-text" onclick="requestProductSpuUnlink('${member.id}')">解除</button></div>
    ${productSpuRemoval===member.id?`<div class="product-spu-unlink-confirm"><span>解除后将移除 ${affectedCrossSkuCount(member.id,item.id)} 条跨 SPU SKU 关联关系。</span><button type="button" onclick="cancelProductSpuUnlink()">取消</button><button type="button" class="btn-danger" onclick="confirmProductSpuUnlink('${member.id}')">确认解除</button></div>`:''}`).join('');
  const linkedSection=`<div class="product-spu-section-head"><strong>已关联 SPU <span>(${members.length})</span></strong>${members.length?`<button type="button" class="btn-text" onclick="toggleProductSpuPicker()">${productSpuPickerOpen?'收起':'添加 SPU'}</button>`:''}</div>
    ${members.length?`<div class="product-spu-linked-list">${linked}</div>`:'<div class="product-spu-empty">暂无关联 SPU，可从当前项目选择。</div>'}`;
  const picker=productSpuPickerOpen?`<div class="product-spu-picker"><div class="relation-section-title"><span id="relationCandidateLabel">当前项目可选 SPU</span>（<span id="relationCandidateCount">${relationCandidates().length}</span>）</div>
    <div id="relationCandidateList" class="relation-candidate-list">${relationCandidateHtml()}</div></div>`:'';
  const body=productRelationManagerTabs()+relationSpuSummary(item)+linkedSection+picker;
  const footer=productSpuPickerOpen?`<span class="relation-selected-count">已选 <b id="relationSelectedCount">${relationSelectedSpus.size}</b> 个</span><button onclick="closeModal()">关闭</button><button id="confirmSpuRelation" class="btn-primary" onclick="saveSpuRelation('product')" ${relationSelectedSpus.size?'':'disabled'}>确认关联</button>`:'<button onclick="closeModal()">关闭</button>';
  showModal('关联不同国家商品',body,footer,true);
}
function switchSkuManagerScope(scope){
  skuManagerScope=scope;
  skuManagerSearch='';
  renderSkuRelationManager();
}
function applySkuManagerSearch(){
  skuManagerSearch=document.getElementById('skuManagerSearch')?.value.trim()||'';
  renderSkuRelationCandidateList();
}
function skuManagerCandidateHtml(candidates){
  const current=activeSkuRecord();
  const autoCodes=new Set(autoSameSpuSkus(current).map(s=>s.code));
  const rows=candidates.map(s=>{
    const automatic=skuManagerScope==='same'&&autoCodes.has(s.code);
    const selected=automatic||skuManagerPicked.has(s.code);
    return `<label class="sku-choice ${selected?'selected':''} ${automatic?'automatic':''}">
      <input type="checkbox" ${selected?'checked':''} ${automatic?'disabled':`onchange="toggleSkuManagerPick('${s.code}',this.checked)"`} aria-label="关联 ${escapeHtml(s.code)}">
      <img src="${thumbs[s.parent.img]}" alt="${escapeHtml(s.spu)} 主图">
    <span class="sku-choice-main"><span class="sku-choice-top"><strong>${escapeHtml(s.code)}</strong>${automatic?'<em>系统已关联</em>':''}</span>
      <span class="sku-choice-title" title="${escapeHtml(s.title)}">${escapeHtml(s.title)}</span><span class="sku-choice-attributes">${escapeHtml(skuAttributeText(s))}</span></span>
    </label>`;
  }).join('');
  return rows||'<div class="sku-choice-empty">没有符合条件的 SKU</div>';
}
function skuManagerCrossGroupsHtml(current){
  const item=getSpu(current?.spu);
  const members=item?detailMembersFor(item).filter(member=>member.id!==item.id):[];
  const q=skuManagerSearch.trim().toLowerCase();
  const groups=members.map(member=>{
    const allSkus=skuVariantsForSpu(member);
    const memberMatch=!q||member.id.toLowerCase().includes(q);
    const shown=memberMatch?allSkus:allSkus.filter(s=>s.code.toLowerCase().includes(q));
    if(!shown.length)return '';
    return `<tbody class="sku-cross-group">${shown.map((s,index)=>`<tr class="${skuManagerPicked.has(s.code)?'selected':''}">
      <td><input type="checkbox" ${skuManagerPicked.has(s.code)?'checked':''} onchange="toggleSkuManagerPick('${s.code}',this.checked)" aria-label="关联 ${escapeHtml(s.code)}"></td>
      <td class="sku-cross-code">${escapeHtml(s.code)}</td>
      ${index===0?`<td class="sku-cross-spu" rowspan="${shown.length}" title="${escapeHtml(member.title)}">${escapeHtml(member.id)}</td>`:''}
      <td class="sku-cross-title" title="${escapeHtml(s.title)}">${escapeHtml(s.title)}</td>
      <td class="sku-cross-attributes">${escapeHtml(skuAttributeText(s))}</td>
    </tr>`).join('')}</tbody>`;
  }).filter(Boolean).join('');
  return `<div class="sku-group-list">${groups?`<table class="sku-cross-table"><colgroup><col style="width:48px"><col style="width:150px"><col style="width:125px"><col><col style="width:170px"></colgroup><thead><tr><th>选择</th><th>SKU</th><th>SPU</th><th>标题</th><th>SKU 属性</th></tr></thead>${groups}</table>`:`<div class="sku-choice-empty">${q?'没有符合条件的 SKU 或 SPU':'暂无已关联的其他 SPU'}</div>`}</div>`;
}
function renderSkuRelationManager(){
  const item=getSpu(activeProductSpu);if(!item)return;
  productRelationManagerTab='sku';
  const current=activeSkuRecord(item);
  if(!current){
    showModal('关联不同国家商品',productRelationManagerTabs()+relationSpuSummary(item)+'<div class="product-spu-empty">当前 SPU 暂无 SKU，可先维护 SPU 关联。</div>','<button onclick="closeModal()">关闭</button>',true);
    return;
  }
  const candidates=skuManagerScope==='same'?sameSpuCandidates(current):crossSpuCandidates(current);
  const q=skuManagerSearch.trim().toLowerCase();
  const filtered=skuManagerScope==='same'?candidates.filter(s=>!q||s.code.toLowerCase().includes(q)):candidates;
  const hasGroup=!!(item.group&&groupInfo[item.group]);
  const autoCodes=new Set(autoSameSpuSkus(current).map(s=>s.code));
  const autoCount=autoCodes.size;
  const pickedCount=candidates.filter(s=>skuManagerPicked.has(s.code)&&(skuManagerScope!=='same'||!autoCodes.has(s.code))).length;
  const candidatePanel=skuManagerScope==='same'
    ?`<div class="sku-same-panel" id="skuManagerCandidateList">${skuManagerCandidateHtml(filtered)}</div>`
    :`<div id="skuManagerCandidateList">${skuManagerCrossGroupsHtml(current)}</div>`;
  const body=productRelationManagerTabs()+`<div class="sku-manager-current"><img src="${thumbs[item.img]}" alt="当前 SKU 主图"><div>
      <div><span>当前 SKU</span><strong>${escapeHtml(current.code)}</strong><span class="sku-manager-current-spu">SPU ${escapeHtml(item.id)}</span></div>
      <div class="sku-manager-current-title" title="${escapeHtml(current.title)}">${escapeHtml(current.title)}</div>
      <div class="sku-manager-current-attr">${escapeHtml(skuAttributeText(current))}</div></div></div>
    <div class="modal-tabs sku-manager-tabs"><button class="modal-tab ${skuManagerScope==='same'?'active':''}" onclick="switchSkuManagerScope('same')">同 SPU</button><button class="modal-tab ${skuManagerScope==='cross'?'active':''}" onclick="switchSkuManagerScope('cross')">跨 SPU</button></div>
    <form class="sku-manager-toolbar" onsubmit="applySkuManagerSearch();return false"><input class="filter-input" id="skuManagerSearch" aria-label="搜索 SKU 或 SPU 编码" placeholder="输入 SKU 或 SPU 编码" value="${escapeHtml(skuManagerSearch)}"><button type="submit" class="btn-primary">搜索</button></form>
    ${skuManagerScope==='cross'&&!hasGroup?'<div class="sku-manager-tip">当前没有关联的 SPU，请先在 <span class="link" onclick="switchProductRelationManagerTab(\'spu\')">SPU 关联</span> 中添加。</div>':''}
    ${candidatePanel}`;
  const footer=`<span class="sku-manager-footer-count">${skuManagerScope==='same'?`自动 ${autoCount} 个 · 手动选择`:'已选'} <b id="skuManagerPickedCount">${pickedCount}</b> 个</span><button onclick="closeModal()">取消</button><button class="btn-primary" ${skuManagerScope==='cross'&&!hasGroup?'disabled':''} onclick="saveSkuRelations()">保存关联</button>`;
  showModal('关联不同国家商品',body,footer,true);
}
function renderSkuRelationCandidateList(){
  // 提交搜索后重绘列表，保留已选项
  const item=getSpu(activeProductSpu),current=activeSkuRecord(item);if(!current)return;
  const candidates=skuManagerScope==='same'?sameSpuCandidates(current):crossSpuCandidates(current);
  const q=skuManagerSearch.trim().toLowerCase();
  const filtered=skuManagerScope==='same'?candidates.filter(s=>!q||s.code.toLowerCase().includes(q)):candidates;
  const list=document.getElementById('skuManagerCandidateList');
  if(list){
    const scroll=list.querySelector('.sku-group-list')?.scrollTop||0;
    list.innerHTML=skuManagerScope==='same'?skuManagerCandidateHtml(filtered):skuManagerCrossGroupsHtml(current);
    if(list.querySelector('.sku-group-list'))list.querySelector('.sku-group-list').scrollTop=scroll;
  }
}
function toggleSkuManagerPick(code,checked){
  if(checked)skuManagerPicked.add(code);else skuManagerPicked.delete(code);
  const current=activeSkuRecord(), candidates=skuManagerScope==='same'?sameSpuCandidates(current):crossSpuCandidates(current);
  const autoCodes=new Set(autoSameSpuSkus(current).map(s=>s.code));
  const c=document.getElementById('skuManagerPickedCount');if(c)c.textContent=candidates.filter(s=>skuManagerPicked.has(s.code)&&(skuManagerScope!=='same'||!autoCodes.has(s.code))).length;
  renderSkuRelationCandidateList();
}
function saveSkuRelations(){
  const item=getSpu(activeProductSpu),current=activeSkuRecord(item);if(!item||!current)return;
  if(skuManagerScope==='cross'&&!item.group){toast('请先在 SPU 关联中添加产品');return;}
  const scopeCandidates=skuManagerScope==='same'?sameSpuCandidates(current):crossSpuCandidates(current);
  const autoCodes=new Set(autoSameSpuSkus(current).map(s=>s.code));
  const allowed=new Set(scopeCandidates.filter(s=>skuManagerScope!=='same'||!autoCodes.has(s.code)).map(s=>s.code));
  const selected=[...skuManagerPicked].filter(code=>allowed.has(code));
  const previous=[...(skuMappingBySku[current.code]||[])];
  const inScope=code=>{const rec=findSkuRecord(code);return rec&&(skuManagerScope==='same'?rec.spu===current.spu:rec.spu!==current.spu)};
  previous.filter(inScope).forEach(code=>{if(!selected.includes(code)){skuMappingBySku[code]=(skuMappingBySku[code]||[]).filter(v=>v!==current.code)}});
  skuMappingBySku[current.code]=[...new Set([...previous.filter(code=>!inScope(code)),...selected])];
  selected.forEach(code=>{if(!skuMappingBySku[code])skuMappingBySku[code]=[];if(!skuMappingBySku[code].includes(current.code))skuMappingBySku[code].push(current.code)});
  productRelationTab='country';
  closeModal();renderProductDetail(activeProductSpu);toast('关联关系已保存（原型模拟）');
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
