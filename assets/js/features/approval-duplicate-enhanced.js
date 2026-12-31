/* 审核页只读的重复开品评分详情示意。正式接入时以下样例由最新一次检测 JSON 替换。 */
const approvalDuplicateEvidence={
  PHO_12RA01:{title:'铁木拱形书架',image:'../assets/images/category-review/shelf.png',titleJudgement:'标题主体一致',titleBasis:'目标与候选均为拱形书架，主体用途均为置物和书本收纳；目标为四层铁木组合，候选为三层，层数和支架细节不同。',imageJudgement:'外形主体不一致',imageBasis:'目标为圆弧顶双侧金属框架，候选为半圆拱顶配封闭侧板；顶部轮廓相近，但侧板和层板连接方式明显不同。',attributeDisplay:'33.33%（一致2/6）\n一致：材质（均为铁+木板）、功能（均用于书本及物品收纳）\n不同：变体属性（黑色四层→白色三层）、尺寸（80×30×150→75×30×130）、重量（18kg→15kg）、包装清单（书架×1→书架×1+安装件×1）',purchaseDisplay:'供应商不同（SUP23010167281 vs SUP23090811460）\n采购价不同（188 vs 162）'},
  PHO_14VQ01:{title:'MDF 圆形触摸镜成人梳妆台+凳子 白色',image:'../assets/images/category-review/cabinet.png',titleJudgement:'标题主体一致',titleBasis:'目标与候选均为圆形触摸镜梳妆台及配套凳，镜面、桌面和凳子的组合对象一致；标题中的颜色和抽屉数量仅为规格描述。',imageJudgement:'外形主体一致',imageBasis:'两图均为圆镜居中、横向桌面和下方配套凳，柜腿及抽屉的整体布局一致；局部拉手形态不影响主体判断。',attributeDisplay:'83.33%（一致5/6）\n一致：变体属性（白色、触摸镜）、尺寸（80×40×135cm）、重量（24kg）、材质（MDF）、功能（梳妆及收纳）\n不同：包装清单（桌体×1+镜×1+凳×1→桌体×1+镜×1+凳×1+安装包×1）',purchaseDisplay:'供应商一致（SUP23112166527）\n采购价不同（448 vs 427）'},
  PHO_14VS02:{title:'圆镜梳妆台带凳子 灰色',image:'../assets/images/category-review/cabinet.png',titleJudgement:'标题主体一致',titleBasis:'两款均是带圆镜和凳子的梳妆台，产品对象相同；候选为灰色，且桌面抽屉数量不同。',imageJudgement:'外形主体一致',imageBasis:'圆形镜面、梳妆桌和配套凳的主体组合一致；柜腿和桌面轮廓相近，候选增加侧边储物格。',attributeDisplay:'50%（一致3/6）\n一致：尺寸（主桌宽度接近）、材质（MDF）、功能（梳妆及收纳）\n不同：变体属性（白色→灰色）、重量（24kg→27kg）、包装清单（桌+镜+凳→桌+镜+凳+侧柜）',purchaseDisplay:'供应商不同（SUP23112166527 vs SUP23060981735）\n采购价不同（448 vs 389）'},
  PAS_31LK01:{title:'商用分体式制冰机 220V 60kg/天',titleJudgement:'标题主体一致',titleBasis:'两款均为商用分体式制冰机，额定电压与制冰用途一致；日产冰量、储冰容量及供电配置也相同。',imageJudgement:'外形主体一致',imageBasis:'两图均为上部制冰模块与下部储冰箱的分体结构，面板、出冰口与前门位置一致。',attributeDisplay:'100%（一致6/6）\n一致：变体属性（220V、60kg/天）、尺寸（56×62×139cm）、重量（78kg）、材质（不锈钢）、包装清单（主机×1+储冰箱×1）、功能（商用制冰）',purchaseDisplay:'供应商一致（SUP23071745891）\n采购价一致（3520）'},
  PSS_39HU01:{title:'户外六角露营帐篷 4-6人',titleJudgement:'标题主体一致',titleBasis:'两款均为户外六角露营帐篷，适用人数和使用场景一致；候选的门窗数量与杆件规格不同。',imageJudgement:'外形主体一致',imageBasis:'两款均为六角形篷顶和多面围布结构，支撑杆布局相近；候选前门开口更宽。',attributeDisplay:'66.67%（一致4/6）\n一致：变体属性（4-6人）、材质（涤纶布）、包装清单（篷布+支架）、功能（户外遮蔽）\n不同：尺寸（300×300×210→330×330×220cm）、重量（11kg→13kg）',purchaseDisplay:'供应商不同（SUP23031867201 vs SUP23041987011）\n采购价不同（268 vs 312）'},
  PSS_39HX02:{title:'户外露营帐篷 4人款',titleJudgement:'标题主体一致',titleBasis:'标题均指向户外露营帐篷，核心用途一致；候选没有明确六角结构，适用人数较少。',imageJudgement:'外形主体不一致',imageBasis:'目标为六角形多杆支撑帐篷，候选为四角穹顶式帐篷，顶部轮廓和支撑结构不同。',attributeDisplay:'33.33%（一致2/6）\n一致：材质（涤纶布）、功能（户外遮蔽）\n不同：变体属性（六角/4-6人→穹顶/4人）、尺寸（300×300×210→260×220×150cm）、重量（11kg→7kg）、包装清单（篷布+支架→帐篷+地钉）',purchaseDisplay:'供应商不同（SUP23031867201 vs SUP23120245161）\n采购价不同（268 vs 198）'},
  PSS_20AX01:{title:'户外折叠收纳桌 铝合金 黑色',titleJudgement:'标题主体一致',titleBasis:'目标与候选均为户外折叠收纳桌，均为铝合金折叠结构，主体用途一致；候选尺寸略小、承重标注不同。',imageJudgement:'外形主体一致',imageBasis:'两图均为长方形折叠桌面配交叉折叠桌腿，桌面与支架连接方式一致；候选桌腿管径略细。',attributeDisplay:'50%（一致3/6）\n一致：变体属性（黑色、折叠）、材质（铝合金）、功能（户外折叠收纳）\n不同：尺寸（60×40×70→55×35×62cm）、重量（4.5kg→3.8kg）、包装清单（桌体×1+收纳袋×1→桌体×1）',purchaseDisplay:'供应商一致（SUP23041987011）\n采购价不同（168 vs 152）'}
};

/* 给静态原型补足只读状态案例。 */
duplicateChecks.PSS_20AP={status:'failed',checkedAt:'2026-10-19 12:00',error_message:'AI 返回结果解析失败',counts:{same:0,style:0,suspected:0},items:[],
  lastSuccess:{checkedAt:'2026-10-17 16:40',counts:{same:0,style:1,suspected:0},items:[{type:'同款产品',spu:'PSS_20AX',sku:'PSS_20AX01',total:74.2,image:86,attributes:50,title:82.5,reason:'折叠收纳桌主体结构一致，尺寸及承重不同'}]}};
records.push({id:7,who:'陈宁',spu:'PSS_41CR',project:'B20261020PS42',title:'户外折叠野餐垫',category:'运动户外休闲>露营装备>',en:'Sports & Outdoors>Camping',date:'2026-10-20 11:20:12',type:'SPU待审'});
records.push({id:8,who:'陈宁',spu:'PSS_41CS',project:'B20261020PS43',title:'户外便携收纳箱',category:'运动户外休闲>露营装备>',en:'Sports & Outdoors>Camping',date:'2026-10-20 11:35:12',type:'SPU待审'});
records.push({id:9,who:'赵怡',spu:'PSS_41CT',project:'B20261020PS44',title:'虚拟组合物料示意',category:'运动户外休闲>组合物料>',en:'Sports & Outdoors>Bundles',date:'2026-10-20 11:50:12',type:'SPU待审'});
duplicateChecks.PSS_41CR={status:'running',checkedAt:'2026-10-20 11:21',counts:{same:0,style:0,suspected:0},items:[]};
duplicateChecks.PSS_41CT={status:'not-applicable',reason:'该 SPU 为虚拟组合物料，不参与重复开品检测',counts:{same:0,style:0,suspected:0},items:[]};
filtered=records.slice();

// 接收项目详情中「填写原因」的原型演示数据；审核页只展示，不提供编辑入口。
function syncDuplicateHandlingDemo(saved,spu=saved?.spu){
  if(!['PHK_3ES4','PHK_3ERY','PHK_3ECA'].includes(spu))return;
  const demoId={PHK_3ES4:10,PHK_3ERY:11,PHK_3ECA:12}[spu];
  const index=records.findIndex(r=>r.spu===spu);
  if(saved?.status!=='continued'){
    if(index>=0){records.splice(index,1);delete duplicateChecks[spu];filtered=records.slice();if(selected===demoId)selected=records[0]?.id??null;refresh()}
    return;
  }
  if(index<0)records.push({id:demoId,who:'孔曼娜',spu,project:'B20260530DEQK',title:saved.targetTitle||'新品 DL 9600BTU 静音移动空调',targetImage:saved.targetImage||'',category:'家居、厨具、家装>制冷设备>移动空调>',en:'Home & Kitchen>Heating & Cooling>Portable Air Conditioners',date:saved.handledAt,type:'SPU待审'});
  const items=(saved.items||[]).map(x=>{
    const comparison=x.preview_comparison||{};
    const evidence=x.preview_evidence||{};
    approvalDuplicateEvidence[x.similar_sku]={
      title:x.similar_title,image:x.similar_image||'',
      titleJudgement:x.title_judgement,titleBasis:evidence.title||x.title_summary||x.reason||'',
      imageJudgement:x.image_judgement,imageBasis:evidence.image||x.image_summary||'',
      attributeDisplay:`${x.attribute_match_percent??'—'}%（一致${x.attribute_match_count??'—'}/6）\n一致：${comparison.matched||'—'}\n不同：${comparison.different||'—'}`,
      purchaseDisplay:`供应商${comparison.supplier||'—'}\n采购价${comparison.price||'—'}`
    };
    return {type:x.duplicate_type,spu:x.similar_spu,sku:x.similar_sku,total:x.total_score,image:x.image_score,attributes:x.attribute_match_percent,title:x.title_score,reason:x.reason||''};
  });
  duplicateChecks[spu]={checkedAt:saved.detectedAt||saved.handledAt,counts:{same:items.filter(x=>x.type==='相同产品').length,style:items.filter(x=>x.type==='同款产品').length,suspected:items.filter(x=>x.type==='疑似重复').length},items,developerConfirmed:true,developerReason:saved.reason,handledBy:saved.handledBy,handledAt:saved.handledAt};
  filtered=records.slice();if(index<0)selected=demoId;refresh();
}
window.addEventListener('message',e=>{
  if(e.source===window.parent&&e.data?.type==='duplicate-handling-demo')syncDuplicateHandlingDemo(e.data.record,e.data.spu);
});
if(window.parent!==window)window.parent.postMessage({type:'duplicate-handling-demo-request'},'*');
['PHK_3ES4','PHK_3ERY','PHK_3ECA'].forEach(spu=>{try{syncDuplicateHandlingDemo(JSON.parse(localStorage.getItem(`duplicate-handling-demo-${spu}`)||'null'),spu)}catch(e){}});

const dupScore=v=>v===null||v===undefined||!Number.isFinite(Number(v))?'—':Number(v).toFixed(2);
const dupColor=v=>v==null?'':v>=85?'red':v>=60?'yellow':'green';
const dupKindClass=t=>t==='相同产品'?'same':t==='同款产品'?'style':'suspected';
let approvalDupFilter='all';
let approvalLastView=null;
let approvalRulesOpen=false;
const duplicateDialog=$('duplicateShade').querySelector('.duplicate-dialog');
$('duplicateDialogBody').classList.add('duplicate-dialog-body');
const bottomRail=document.createElement('div');bottomRail.className='dup-bottom-scroll';bottomRail.innerHTML='<div></div>';duplicateDialog.append(bottomRail);
const floatingTip=document.createElement('div');floatingTip.className='dup-floating-tip';document.body.append(floatingTip);

renderDuplicateSummary=function(record){
  const result=duplicateChecks[record.spu];
  if(!result)return '<span class="duplicate-inline"><strong>未检测</strong></span>';
  if(result.status==='running')return '<span class="duplicate-inline"><strong>检测中</strong></span>';
  if(result.status==='failed'){
    const reason=String(result.error_message||result.reason||'检测任务执行异常').trim().replace(/[。；;]+$/,'');
    if(result.lastSuccess){
      return `<span class="dup-fail-block" title="${esc(reason)}"><strong class="dup-fail-text">检测失败</strong><a class="dup-last-link" href="#" data-duplicate-last="1" aria-label="查看上一次检测结果">查看上次结果</a></span>`;
    }
    return `<span class="duplicate-inline"><strong>检测失败（${esc(reason)}）</strong></span>`;
  }
  if(result.status==='not-applicable')return `<span class="duplicate-inline" title="${esc(result.reason)}"><strong>—</strong></span>`;
  const {same,style,suspected}=result.counts;
  if(!same&&!style&&!suspected)return '<span class="duplicate-inline"><strong>未发现重复</strong></span>';
  const counts=[['相同',same],['同款',style],['疑似',suspected]].filter(([,n])=>n>0).map(([t,n])=>`${t} ${n}`).join(' · ');
  const scored=result.items.map(x=>x.total).filter(x=>Number.isFinite(Number(x)));
  const highest=scored.length?Math.max(...scored).toFixed(2):'—';
  return `<a class="duplicate-result variant-b" href="#" data-duplicate-detail="1" aria-label="查看重复开品检测详情，最高相似分 ${highest}，${counts}"><span class="result-score">最高相似分 <b>${highest}</b></span><span class="result-counts">${counts}</span>${result.developerConfirmed?`<span class="dup-approval-note">${result.developerReason?'已附开发说明':'开发已确认'}</span>`:''}</a>`;
};

function approvalEvidenceCell(score,source,judgement,basis){
  const label=source?` <span>（${esc(source)}）</span>`:'';
  return `<td class="dup-evidence-col"><strong>${dupScore(score)}${label}</strong><b>${esc(judgement)}</b><span class="dup-evidence-detail" tabindex="0" data-tip="${esc(basis)}">${esc(basis)}</span></td>`;
}
function approvalTextCell(value){
  const lines=String(value||'—').split('\n');
  return `<td class="dup-evidence-col"><strong>${esc(lines[0])}</strong>${lines.slice(1).map(line=>`<span class="dup-evidence-detail" tabindex="0" data-tip="${esc(line)}">${esc(line)}</span>`).join('')}</td>`;
}
function approvalImage(item,evidence){
  if(evidence.image)return `<img class="dup-picture" src="${esc(evidence.image)}" alt="${esc(evidence.title)}主图">`;
  const label=/收纳|桌/.test(evidence.title||'')?'收纳桌':item.type==='相同产品'?'制冰机':'帐篷';
  return `<svg class="dup-picture" role="img" aria-label="${label}示意图" viewBox="0 0 58 58"><rect width="58" height="58" fill="#f5f7f9"/><rect x="11" y="13" width="36" height="34" rx="3" fill="#cbd5dd"/><rect x="15" y="17" width="28" height="22" fill="#e9eff3"/><text x="29" y="52" text-anchor="middle" font-size="8" fill="#607481">${label}</text></svg>`;
}
function approvalDuplicateRows(record){
  const result=approvalLastView||duplicateChecks[record.spu];
  const rank={'相同产品':0,'同款产品':1,'疑似重复':2};
  return [...result.items].sort((a,b)=>(rank[a.type]??9)-(rank[b.type]??9)||(b.total??-1)-(a.total??-1))
    .filter(item=>approvalDupFilter==='all'||item.type===approvalDupFilter);
}
const APPROVAL_TARGET_DETAILS={
  PHK_3ES4:{variant:'英规、白色',sizeWeight:'44×42×80 cm；28 kg',packaging:'主机×1、遥控器×1、排风管×1、说明书×1',material:'ABS',fn:'制冷、制热',supplier:'SUP24086918582'},
  PHK_3ERY:{variant:'欧规、白色',sizeWeight:'44×42×80 cm；28 kg',packaging:'主机×1、遥控器×1、排风管×1、说明书×1',material:'ABS',fn:'制冷、制热',supplier:'SUP24086918582'},
  PHK_3ECA:{variant:'美规、白色',sizeWeight:'44×42×80 cm；27.5 kg',packaging:'主机×1、遥控器×1、排风管×1、说明书×1',material:'ABS',fn:'单制冷',supplier:'SUP24086918583'},
  PHO_13MW:{variant:'黑色、四层',sizeWeight:'80×30×150 cm；18 kg',packaging:'书架×1、安装件×1、说明书×1',material:'铁+木板',fn:'书本及物品收纳',supplier:'SUP23010167281'},
  PHO_15GJ:{variant:'白色、触摸镜',sizeWeight:'80×40×135 cm；24 kg',packaging:'桌体×1、镜×1、凳×1、安装包×1',material:'MDF',fn:'梳妆及收纳',supplier:'SUP23112166527'},
  PSS_33AN:{variant:'红色',sizeWeight:'30×20×10 cm；0.5 kg',packaging:'配件×1',material:'人造皮',fn:'钓鱼配件',supplier:'SUP23031867201'},
  PSS_20AP:{variant:'黑色',sizeWeight:'60×40×70 cm；4.5 kg',packaging:'桌体×1、收纳袋×1',material:'铝合金',fn:'户外折叠收纳',supplier:'SUP23041987011'},
  PAS_33BV:{variant:'220V、60kg/天',sizeWeight:'56×62×139 cm；78 kg',packaging:'主机×1、储冰箱×1、说明书×1',material:'不锈钢',fn:'商用制冰',supplier:'SUP23071745891'},
  PSS_41CQ:{variant:'4-6人、米色',sizeWeight:'300×300×210 cm；11 kg',packaging:'篷布×1、支架×1、地钉×1',material:'涤纶布',fn:'户外遮蔽',supplier:'SUP23031867201'}
};
function approvalTargetTable(record){
  const targetSku={PHK_3ES4:'PHK_3ES4QX5Q',PHK_3ERY:'PHK_3ERY4R9N',PHK_3ECA:'PHK_3ECAQX5Q',PHO_15GJ:'PHO_15GJ4KXK',PHO_14VQ:'PHO_14VQ8XQ2',PAS_31LK:'PAS_31LK6P82',PSS_39HU:'PSS_39HU7VC3'}[record.spu]||`${record.spu}01`;
  const targetImage=record.targetImage||(record.title.includes('书架')?'../assets/images/category-review/shelf.png':record.category.includes('家具')?'../assets/images/category-review/cabinet.png':'');
  const info=APPROVAL_TARGET_DETAILS[record.spu]||{};
  const detail=v=>esc(v||'—');
  return `<div class="dup-table-section-label dup-target-label">目标产品</div><div class="dup-table-wrap"><table class="dup-candidates-table dup-target-table"><colgroup><col style="width:8%"><col style="width:10%"><col style="width:17%"><col style="width:6%"><col style="width:10%"><col style="width:12%"><col style="width:12%"><col style="width:6%"><col style="width:7%"><col style="width:12%"></colgroup><thead><tr><th>SPU</th><th>代表 SKU</th><th>产品标题</th><th>主图</th><th>变体属性</th><th>尺寸重量</th><th>包装清单</th><th>材质</th><th>功能</th><th>采购信息</th></tr></thead><tbody><tr><td><span class="dup-spu-strong">${esc(record.spu)}</span></td><td class="dup-sku-col">${esc(targetSku)}</td><td class="dup-title-col">${esc(record.title)}</td><td class="dup-photo-col">${targetImage?`<img class="dup-candidate-row-img" src="${esc(targetImage)}" alt="目标主图">`:'—'}</td><td>${detail(info.variant)}</td><td>${detail(info.sizeWeight)}</td><td>${detail(info.packaging)}</td><td>${detail(info.material)}</td><td>${detail(info.fn)}</td><td>${detail(info.supplier)}</td></tr></tbody></table></div>`;
}
function approvalRules(){
  const line=(label,value)=>`<div class="dup-rule-line"><span class="dup-rule-label">${label}：</span><span>${value}</span></div>`;
  return `<div class="dup-rule-section-title">重复类别判断</div><div class="dup-rule-lines">${line('相同产品','标题/外形主体均一致，并且供应商与采购价整数部分一致，或尺寸、重量、材质、功能基本一致。')}${line('同款产品','标题/外形主体均一致，但采购价与关键规格均未达到相同产品标准。')}${line('疑似重复','标题/外形主体只有一项一致，另一项不一致或无法确认。')}</div><div class="dup-rule-score-section"><div class="dup-rule-section-title">分数计算</div><div class="dup-rule-lines">${line('属性分','属性、尺寸、重量、材质、包装清单、功能共 6 项；每项同权，属性分＝一致项数÷6×100。')}${line('综合分','图片分×50%＋属性分×30%＋标题分×20%；综合分仅供参考，不直接决定重复类别。')}</div></div>`;
}
function approvalPurchaseDisplay(value){
  return String(value||'—').split(/\r?\n/).map(line=>{
    if(line.startsWith('供应商一致')) return line.replace(/供应商一致[（(]([^）)]+)[）)]/,(_,code)=>`供应商一致（${code.includes(' vs ')?code:`${code} vs ${code}`}）`);
    if(line.startsWith('采购价')) return line.replace(/[（(][^）)]*[）)]/g,'');
    return line;
  }).join('\n');
}
renderDuplicateCheck=function(record){
  const result=approvalLastView||duplicateChecks[record.spu];
  const all=result.items;
  const filters=[['all','全部',all.length],['相同产品','相同产品',result.counts.same],['同款产品','同款产品',result.counts.style],['疑似重复','疑似重复',result.counts.suspected]].filter(([k,,n])=>k==='all'||n>0);
  const rows=approvalDuplicateRows(record).map(item=>{
    const d=approvalDuplicateEvidence[item.sku]||{};
    const imageSource=d.imageScoreType?`AI${d.imageScoreType}`:'';
    return `<tr><td class="dup-result-first-col"><span class="dup-result-tag ${dupKindClass(item.type)}">${esc(item.type)}</span></td>
      <td><strong class="dup-score-main ${record.category.includes('家具')?'':dupColor(item.total)}">${dupScore(item.total)}</strong><div class="dup-score-breakdown"><span>图片 <b>${dupScore(item.image)}</b></span><span>属性 <b>${dupScore(item.attributes)}</b></span><span>标题 <b>${dupScore(item.title)}</b></span></div></td>
      <td><span class="dup-spu-static">${esc(item.spu)}</span></td><td class="dup-sku-col"><span class="candidate">${esc(item.sku)}</span></td><td class="dup-title-col">${esc(d.title||'—')}</td><td class="dup-photo-col">${approvalImage(item,d)}</td><td class="dup-state-col"><span data-current-product-state="${esc(item.spu)}">正在获取…</span></td>
      ${approvalEvidenceCell(item.title,'',d.titleJudgement||'标题主体无法比较',d.titleBasis||item.reason)}
      ${approvalEvidenceCell(item.image,imageSource,d.imageJudgement||'外形主体无法确认',d.imageBasis||item.reason)}
      ${approvalTextCell(d.attributeDisplay)}${approvalTextCell(approvalPurchaseDisplay(d.purchaseDisplay))}</tr>`;
  }).join('');
  const filtersHtml=filters.map(([key,label,n])=>`<button type="button" data-dup-filter="${esc(key)}" class="dup-filter-chip ${approvalDupFilter===key?'active':''}">${esc(label)} <b>${n}</b></button>`).join('');
  return `<section class="duplicate-review" aria-label="重复开品检测"><div class="duplicate-review-body">
    ${approvalTargetTable(record)}
    ${result.developerConfirmed?`<section class="dup-handling-review"><div class="dup-handling-review-head"><strong>开发处理</strong><span>已在进入审核前${result.developerReason?'填写说明':'确认'}</span></div><p>${esc(result.developerReason||'已查看检测结果，确认继续')}</p><small>${esc(result.handledBy||'开发')} · ${esc(result.handledAt||'')}</small></section>`:''}
    <div class="dup-table-section-label dup-section-head"><span>检测明细</span><button type="button" class="dup-rule-toggle" data-dup-rules="1">判定规则 ${approvalRulesOpen?'▴':'▾'}</button></div><div class="dup-rule-inline" ${approvalRulesOpen?'':'hidden'}>${approvalRules()}</div>
    <div class="dup-filter-bar">${filtersHtml}</div>
    <div class="dup-table-wrap dup-preview-list duplicate-review-table-wrap"><table class="dup-candidates-table duplicate-review-table"><colgroup><col style="width:100px"><col style="width:155px"><col style="width:120px"><col style="width:145px"><col style="width:220px"><col style="width:85px"><col style="width:130px"><col style="width:230px"><col style="width:230px"><col style="width:310px"><col style="width:220px"></colgroup><thead><tr><th>检测结果</th><th>综合分</th><th>SPU</th><th>代表 SKU</th><th>产品标题</th><th>主图</th><th>产品状态</th><th>标题主体判断</th><th>外形主体判断</th><th>属性比对</th><th>采购判断</th></tr></thead><tbody>${rows||'<tr><td colspan="11">该分类下没有检测记录</td></tr>'}</tbody></table></div>
  </div></section>`;
};
function syncApprovalBottomRail(){
  const wrap=$('duplicateDialogBody').querySelector('.duplicate-review-table-wrap');
  bottomRail.style.display=wrap&&wrap.scrollWidth>wrap.clientWidth?'block':'none';
  if(!wrap)return;
  bottomRail.firstElementChild.style.width=`${wrap.scrollWidth}px`;
  bottomRail.onscroll=()=>{if(wrap.scrollLeft!==bottomRail.scrollLeft)wrap.scrollLeft=bottomRail.scrollLeft};
  wrap.onscroll=()=>{if(bottomRail.scrollLeft!==wrap.scrollLeft)bottomRail.scrollLeft=wrap.scrollLeft};
}
openDuplicateCheck=function(view){
  const record=records.find(r=>r.id===selected&&filtered.includes(r));if(!record)return;
  const raw=duplicateChecks[record.spu];if(!raw)return;
  const last=view==='last'&&raw.status==='failed'&&raw.lastSuccess;
  const result=last?raw.lastSuccess:raw;
  if(result.status||!result.items.length)return;
  approvalLastView=last?result:null;
  approvalDupFilter='all';approvalRulesOpen=false;$('duplicateDialogTitle').textContent='重复品检测报告';
  $('duplicateDialogTime').textContent=`检测时间：${result.checkedAt}`;
  $('duplicateDialogBody').innerHTML=renderDuplicateCheck(record);$('duplicateShade').classList.add('open');
  window.duplicateProductStatus?.refresh($('duplicateDialogBody'));
  requestAnimationFrame(syncApprovalBottomRail);
};
const originalCloseDuplicateCheck=closeDuplicateCheck;
closeDuplicateCheck=function(){approvalLastView=null;floatingTip.style.display='none';originalCloseDuplicateCheck()};
$('detail').addEventListener('click',e=>{
  const last=e.target.closest('[data-duplicate-last]');if(!last)return;
  e.preventDefault();openDuplicateCheck('last');
});
$('duplicateDialogBody').addEventListener('click',e=>{
  const rules=e.target.closest('[data-dup-rules]');if(rules){approvalRulesOpen=!approvalRulesOpen;rules.textContent=`判定规则 ${approvalRulesOpen?'▴':'▾'}`;rules.parentElement.nextElementSibling.hidden=!approvalRulesOpen;return;}
  const button=e.target.closest('[data-dup-filter]');if(!button)return;
  approvalDupFilter=button.dataset.dupFilter;
  const record=records.find(r=>r.id===selected);if(!record)return;
  $('duplicateDialogBody').innerHTML=renderDuplicateCheck(record);window.duplicateProductStatus?.refresh($('duplicateDialogBody'));requestAnimationFrame(syncApprovalBottomRail);
});
function placeApprovalTip(el){
  const value=el?.dataset.tip;if(!value)return;
  floatingTip.textContent=value;floatingTip.style.display='block';
  const rect=el.getBoundingClientRect(),tip=floatingTip.getBoundingClientRect();
  floatingTip.style.left=`${Math.max(12,Math.min(rect.left,innerWidth-tip.width-12))}px`;
  floatingTip.style.top=`${Math.max(12,rect.top-tip.height-8)}px`;
}
$('duplicateDialogBody').addEventListener('mouseover',e=>{const el=e.target.closest('[data-tip]');if(el)placeApprovalTip(el)});
$('duplicateDialogBody').addEventListener('mouseout',e=>{if(e.target.closest('[data-tip]'))floatingTip.style.display='none'});
$('duplicateDialogBody').addEventListener('focusin',e=>{const el=e.target.closest('[data-tip]');if(el)placeApprovalTip(el)});
$('duplicateDialogBody').addEventListener('focusout',()=>floatingTip.style.display='none');
window.addEventListener('resize',()=>{if($('duplicateShade').classList.contains('open'))requestAnimationFrame(syncApprovalBottomRail)});
refresh();
