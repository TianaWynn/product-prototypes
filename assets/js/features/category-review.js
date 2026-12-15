(function () {
  'use strict';
  const STORAGE_KEY = 'starmerx-category-review-demo-v2';
  // 原型映射：正式系统应由“基础配置 → 审批权限”接口返回审核人。
  const workflow = [
    { name: '一级审核', mode: 'or', people: ['杨若娜', '连真真'] }
  ];
  const REASON_EDIT_SPU = '开发在 SPU 编辑页调整产品品类，并在保存时确认提交审核。';
  const people = [
    { name: '孔曼娜', role: '开发' }, { name: '徐青武', role: '开发' },
    { name: '陈嘉禾', role: '运营' }, { name: '林晓静', role: '运营' },
    { name: '杨若娜', role: '一级审核人' }, { name: '连真真', role: '一级审核人' }
  ];
  const categoryOptions = [
    '家居、厨具、家装 > 制热、制冷设备 > 移动空调',
    '家居、厨具、家装 > 大家电 > 空调',
    '玩具和游戏 > 娃娃 > 时装娃娃',
    '玩具和游戏 > 娃娃配件 > 娃娃',
    '家居、厨具、家装 > 家具 > 户外家具',
    '家居、厨具、家装 > 庭院 > 遮阳篷',
    '工具和家居装修 > 电动工具 > 清洁设备',
    '工具和家居装修 > 户外动力设备 > 高压清洗机',
    '家居、厨具、家装 > 家具 > 床架',
    '家居、厨具、家装 > 卧室家具 > 床',
    '家居、厨具、家装 > 收纳整理 > 储物柜',
    '家居、厨具、家装 > 家具 > 抽屉柜',
    '家居、厨具、家装 > 家具 > 书架',
    '家居、厨具、家装 > 收纳整理 > 置物架'
  ];
  const englishCategories = [
    'Home & Kitchen > Heating & Cooling > Portable Air Conditioners',
    'Home & Kitchen > Large Appliances > Air Conditioners',
    'Toys & Games > Dolls > Fashion Dolls',
    'Toys & Games > Doll Accessories > Dolls',
    'Home & Kitchen > Furniture > Outdoor Furniture',
    'Home & Kitchen > Patio > Awnings',
    'Tools & Home Improvement > Power Tools > Cleaning Equipment',
    'Tools & Home Improvement > Outdoor Power Equipment > Pressure Washers',
    'Home & Kitchen > Furniture > Bed Frames',
    'Home & Kitchen > Bedroom Furniture > Beds',
    'Home & Kitchen > Storage & Organization > Storage Cabinets',
    'Home & Kitchen > Furniture > Chests of Drawers',
    'Home & Kitchen > Furniture > Bookcases',
    'Home & Kitchen > Storage & Organization > Shelving Units'
  ];
  const englishCategory = category => englishCategories[categoryOptions.indexOf(category)] || '—';
  const sourceBySpu = Object.fromEntries(spuData.map(item => [item.id, item]));
  const competitorAsins = {
    PHK_3ES4:['B0G2XQT133'],
    PHK_3ERY:['B0GY7B3712','B0F8LQ2M6K'],
    PHK_3ERV:['B0D7R9K4T2'],
    PHK_3ERU:['B0C9M5W8P1'],
    PHK_3ERT:['B0F3N7Q6H4','B0D8K2V9S5','B0G1P4J7L3'],
    PHK_3FBD:['B0CY8N4T2R'],
    PHK_3FCB:['B0D6W3K9M5'],
    PHK_3FSH:['B0F2Q7L4V8','B0C5R9H3N6']
  };
  function makeProduct(spu, owner, category) {
    const item = sourceBySpu[spu];
    return {spu, title:item.title, project:item.productLine?'B20261120HOME':'B20260530DEQK', productLine:item.productLine||'电器 > 空调', owner, approvedAt:'2026-10-18 15:34', category, region:item.region, score:item.score, purchase:item.purchase, img:item.img};
  }
  const seed = {
    products: [
      makeProduct('PHK_3ES4','孔曼娜',categoryOptions[0]),
      makeProduct('PHK_3ERY','孔曼娜',categoryOptions[0]),
      makeProduct('PHK_3ERV','徐青武',categoryOptions[1]),
      makeProduct('PHK_3ERU','徐青武',categoryOptions[0]),
      makeProduct('PHK_3ERT','孔曼娜',categoryOptions[0]),
      makeProduct('PHK_3EPQ','孔曼娜',categoryOptions[0]),
      makeProduct('PHK_3FBD','周雨婷',categoryOptions[8]),
      makeProduct('PHK_3FCB','周雨婷',categoryOptions[10]),
      makeProduct('PHK_3FSH','李文博',categoryOptions[13])
    ],
    requests: [
      { id:'PL20261128001', spu:'PHK_3ES4', title:sourceBySpu.PHK_3ES4.title, applicant:'孔曼娜', submittedAt:'2026-11-28 09:32', original:categoryOptions[0], target:categoryOptions[1], reason:'该款移动空调已经完成 SPU 审核。根据最新商品分类口径，申请将其从制热、制冷设备调整至大家电下的空调类目。', status:'pending', level:1, votes:[], history:[{time:'2026-11-28 09:32', who:'孔曼娜', action:'提交变更申请', comment:'原品类继续生效'}] },
      { id:'PL20261127003', spu:'PHK_3ERY', title:sourceBySpu.PHK_3ERY.title, applicant:'孔曼娜', submittedAt:'2026-11-27 14:08', original:categoryOptions[0], target:categoryOptions[1], reason:'欧规版本与同系列商品保持一致，申请调整到大家电空调类目。', status:'pending', level:1, votes:[], history:[{time:'2026-11-27 14:08',who:'孔曼娜',action:'提交变更申请',comment:'原品类继续生效'}] },
      { id:'PL20261126002', spu:'PHK_3ERV', title:sourceBySpu.PHK_3ERV.title, applicant:'徐青武', submittedAt:'2026-11-26 11:14', original:categoryOptions[0], target:categoryOptions[1], reason:'商品主要用途为室内制冷制热，申请调整到大家电空调类目。', status:'approved', level:1, votes:[{level:1,who:'连真真'}], history:[{time:'2026-11-26 11:14',who:'徐青武',action:'提交变更申请',comment:'原品类继续生效'},{time:'2026-11-26 13:15',who:'连真真',action:'一级审核通过，品类已生效',comment:'同意'}] },
      { id:'PL20261125001', spu:'PHK_3ERU', title:sourceBySpu.PHK_3ERU.title, applicant:'徐青武', submittedAt:'2026-11-25 10:05', original:categoryOptions[0], target:categoryOptions[1], reason:'申请同步到大家电空调类目。', status:'rejected', level:1, votes:[], history:[{time:'2026-11-25 10:05',who:'徐青武',action:'提交变更申请',comment:'原品类继续生效'},{time:'2026-11-25 16:22',who:'杨若娜',action:'一级审核驳回',comment:'请补充目标类目的匹配依据'}] },
      { id:'PL20261124002', spu:'PHK_3ERT', title:sourceBySpu.PHK_3ERT.title, applicant:'孔曼娜', submittedAt:'2026-11-28 16:05', original:categoryOptions[0], target:categoryOptions[1], reason:'智能款移动空调的功能与属性更贴近大家电空调，且欧规版本需与同系列商品保持一致，申请调整。', status:'pending', level:1, revision:3, votes:[], history:[{time:'2026-11-24 15:40',who:'孔曼娜',action:'提交变更申请',comment:'移动空调 → 空调'},{time:'2026-11-26 10:12',who:'孔曼娜',action:'修改申请',comment:'目标品类：空调 → 移动空调'},{time:'2026-11-28 16:05',who:'孔曼娜',action:'修改申请',comment:'目标品类：移动空调 → 空调；变更原因已更新'}] },
      { id:'PL20261202001', spu:'PHK_3FBD', title:sourceBySpu.PHK_3FBD.title, applicant:'周雨婷', submittedAt:'2026-12-02 10:18', original:categoryOptions[8], target:categoryOptions[9], reason:'该款床架的商品属性更适合卧室家具下的床品类。', status:'cancelled', cancelType:'superseded', supersededBy:'PL20261203001', level:1, votes:[], history:[{time:'2026-12-02 10:18',who:'周雨婷',action:'提交变更申请',comment:`当前品类：${categoryOptions[8]}；申请变更为：${categoryOptions[9]}`},{time:'2026-12-03 09:36',who:'陈嘉禾',action:'旧申请自动取消',comment:'新申请已替代，商品仍显示原品类'}] },
      { id:'PL20261203001', spu:'PHK_3FBD', title:sourceBySpu.PHK_3FBD.title, applicant:'陈嘉禾', submittedAt:'2026-12-03 09:36', original:categoryOptions[8], target:categoryOptions[10], reason:'该款为带储物功能的床架，运营侧评估归入收纳整理类目流量更匹配，申请调整。', status:'pending', level:1, votes:[], history:[{time:'2026-12-03 09:36',who:'陈嘉禾',action:'提交变更申请',comment:`当前品类：${categoryOptions[8]}；申请变更为：${categoryOptions[10]}`}] },
      { id:'PL20261202002', spu:'PHK_3FCB', title:sourceBySpu.PHK_3FCB.title, applicant:'周雨婷', submittedAt:'2026-12-02 09:44', original:categoryOptions[10], target:categoryOptions[11], reason:'按柜体结构申请调整为抽屉柜类目。', status:'pending', level:1, votes:[], reviewers:['连真真'], history:[{time:'2026-12-02 09:44',who:'周雨婷',action:'提交变更申请',comment:'原品类继续生效'}] },
      { id:'PL20261201001', spu:'PHK_3FSH', title:sourceBySpu.PHK_3FSH.title, applicant:'李文博', submittedAt:'2026-12-01 15:25', original:categoryOptions[12], target:categoryOptions[13], reason:'置物架用途对应收纳整理类目。', status:'approved', level:1, votes:[{level:1,who:'杨若娜'}], history:[{time:'2026-12-01 15:25',who:'李文博',action:'提交变更申请',comment:'原品类继续生效'},{time:'2026-12-01 16:40',who:'杨若娜',action:'一级审核通过，品类已生效',comment:'同意'}] }
    ]
  };
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clone = value => JSON.parse(JSON.stringify(value));
  let data;
  try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); data = saved && Array.isArray(saved.products) && Array.isArray(saved.requests) ? saved : clone(seed); } catch (_) { data = clone(seed); }
  // 已打开过原型的浏览器也补入新商品；已有审核结果保持原样。
  ['PHK_3FBD','PHK_3FCB','PHK_3FSH'].forEach(spu=>{
    if(!data.products.some(p=>p.spu===spu))data.products.push(clone(seed.products.find(p=>p.spu===spu)));
    const request=seed.requests.find(r=>r.spu===spu);
    if(!data.requests.some(r=>r.id===request.id))data.requests.push(clone(request));
  });
  // 将浏览器中旧的多级演示记录收敛到一级；在审申请重新等待一级审核。
  data.requests.forEach(r=>{
    if(r.level===1 && !(r.history||[]).some(h=>/二级|三级/.test(h.action)))return;
    const history=Array.isArray(r.history)?r.history:[];
    const submitted=history.find(h=>/提交/.test(h.action))||{time:r.submittedAt,who:r.applicant,action:'提交变更申请',comment:'原品类继续生效'};
    const final=history[history.length-1];
    r.level=1;
    if(r.status==='pending'){r.votes=[];r.history=[submitted];return;}
    if(r.status==='approved'||r.status==='rejected'){
      const approved=r.status==='approved';
      const decision=[...history].reverse().find(h=>approved?/通过/.test(h.action):/驳回|拒绝/.test(h.action))||final;
      r.votes=approved?[{level:1,who:decision?.who||workflow[0].people[0]}]:[];
      r.history=[submitted,{time:decision?.time||r.submittedAt,who:decision?.who||workflow[0].people[0],action:approved?'一级审核通过，品类已生效':'一级审核驳回',comment:decision?.comment||''}];
    }
  });
  data.requests.filter(r=>r.status==='approved').forEach(r=>{const p=data.products.find(item=>item.spu===r.spu);if(p)p.category=r.correctedTarget||r.target;});
  // 演示用：把“改过两版”的申请同步给已打开过的浏览器（只补历史，不动审核状态）
  const revisedDemo=data.requests.find(r=>r.id==='PL20261124002');
  const revisedSeed=seed.requests.find(r=>r.id==='PL20261124002');
  if(revisedDemo&&revisedSeed&&(revisedDemo.history||[]).length<revisedSeed.history.length){
    revisedDemo.history=clone(revisedSeed.history);
    revisedDemo.revision=revisedSeed.revision;
    revisedDemo.submittedAt=revisedSeed.submittedAt;
    revisedDemo.reason=revisedSeed.reason;
    delete revisedDemo.reviewers;
  }
  // 将旧版浏览器中合并成一条的床架演示记录拆成两条独立申请。
  const coeditDemo=data.requests.find(r=>r.id==='PL20261202001');
  if(coeditDemo&&coeditDemo.status==='pending'&&!data.requests.some(r=>r.id==='PL20261203001')){
    Object.assign(coeditDemo,clone(seed.requests.find(r=>r.id==='PL20261202001')));
    if(!data.requests.some(r=>r.id==='PL20261203001'))data.requests.push(clone(seed.requests.find(r=>r.id==='PL20261203001')));
  }
  // 无权限置灰演示交给 PHK_3FCB（seed 中已指定审核人），PL20261124002 保持可审核
  spuData.forEach(item=>{if(!data.products.some(p=>p.spu===item.id))data.products.push(makeProduct(item.id,'孔曼娜',categoryOptions[0]));});
  let statusFilter = 'pending';
  let pendingDecisionIds = [];
  const selectedIds = new Set();
  let page = 1;
  let pageSize = 10;
  let appliedFilters = {};
  let toastTimer;
  function publishState() {
    if (window.parent === window) return;
    window.parent.postMessage({type:'category-review-state',products:Object.fromEntries(data.products.map(p=>[p.spu,{category:p.category,title:p.title,project:p.project,productLine:p.productLine,owner:p.owner}])),requests:data.requests.map(r=>({spu:r.spu,status:r.status,level:r.level,target:r.target,submittedAt:r.submittedAt})),categories:categoryOptions},'*');
  }
  function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (_) {} publishState(); }
  function now() { return new Date().toLocaleString('sv-SE', {hour12:false}).replace('T',' '); }
  function product(spu) { return data.products.find(p => p.spu === spu); }
  function statusText(r) { return r.status === 'pending' ? '待1级审核' : r.status==='approved'&&r.correctedTarget?'更正后通过':({approved:'审核通过',rejected:'审核驳回',cancelled:r.cancelType==='superseded'?'已取消':'已撤回',draft:'草稿'}[r.status] || r.status); }
  function note(text) { const el=$('toast'); el.textContent=text; el.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'),2800); }
  function renderTabs() {
    const tabs=[['pending','待审核'],['approved','审核通过'],['rejected','审核驳回'],['cancelled','已取消'],['all','全部']];
    $('statusTabs').innerHTML=tabs.map(([key,label])=>`<button type="button" role="tab" aria-selected="${statusFilter===key}" class="${statusFilter===key?'active':''}" data-status="${key}">${label}<em>${key==='all'?data.requests.length:data.requests.filter(r=>r.status===key).length}</em></button>`).join('');
  }
  function filtered() {
    const f=appliedFilters;
    const includes=(value,query)=>!query||String(value||'').toLowerCase().includes(query.toLowerCase());
    return data.requests.filter(r=>{
      const p=product(r.spu);
      return (statusFilter==='all'||r.status===statusFilter)
        &&includes(r.spu,f.spu)&&includes(p?.project,f.project)
        &&includes(p?.owner,f.owner)&&includes(r.applicant,f.applicant)
        &&(!f.start||r.submittedAt.slice(0,10)>=f.start)&&(!f.end||r.submittedAt.slice(0,10)<=f.end)
        &&(!f.reviewer||[...r.votes.map(v=>v.who),...(r.reviewers||workflow[0].people)].some(name=>includes(name,f.reviewer)));
    }).sort((a,b)=>b.submittedAt.localeCompare(a.submittedAt));
  }
  function pageRows() { return filtered().slice((page-1)*pageSize,page*pageSize); }
  function exportReviews() {
    const rows=filtered();
    if(!rows.length){note('当前筛选条件下没有可导出的申请');return;}
    const headers=['项目编号','SPU','主图','标题','竞品 ASIN','品线','当前生效品类','当前生效品类（英文）','申请变更品类','申请变更品类（英文）','产品负责人','申请人','申请时间','审批进度'];
    const records=rows.map(r=>{
      const p=product(r.spu),item=sourceBySpu[r.spu],current=p?.category||r.original;
      return [p?.project||'',r.spu,item&&thumbs[item.img]?'有':'无',r.title,(competitorAsins[r.spu]||[]).join('；'),p?.productLine||'电器 > 空调',current,englishCategory(current),r.target,englishCategory(r.target),p?.owner||'',r.applicant,r.submittedAt,statusText(r)];
    });
    const quote=value=>{
      const safe=String(value??'').replace(/^[\s\uFEFF]*[=+@-]/,match=>"'"+match);
      return '"'+safe.replace(/"/g,'""')+'"';
    };
    const csv='\uFEFF'+[headers,...records].map(row=>row.map(quote).join(',')).join('\r\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
    const link=document.createElement('a');link.href=url;link.download=`品类审核列表-${now().slice(0,10)}.csv`;document.body.appendChild(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    note(`已导出 ${rows.length} 条申请`);
  }
  function renderTable() {
    const all=filtered(), pages=Math.max(1,Math.ceil(all.length/pageSize)); page=Math.min(page,pages);
    const rows=pageRows();
    // 只有“待审核”页签需要勾选审批，其余页签不展示勾选框
    const showSelect=statusFilter==='pending';
    const table=document.querySelector('.review-table');
    if(table)table.classList.toggle('hide-select',!showSelect);
    const selectable=showSelect?rows.filter(canApprove).map(r=>r.id):[];
    [...selectedIds].forEach(id=>{if(!selectable.includes(id))selectedIds.delete(id);});
    $('reviewTbody').innerHTML=rows.length?rows.map(r=>{
      const p=product(r.spu), item=sourceBySpu[r.spu], image=item&&thumbs[item.img];
      const asins=competitorAsins[r.spu]||[];
      const asinCell=asins.length?asins.map(asin=>`<a href="https://www.amazon.com/dp/${encodeURIComponent(asin)}" target="_blank" rel="noopener noreferrer" aria-label="在亚马逊打开竞品 ${esc(asin)}">${esc(asin)}</a>`).join(''):'<span class="empty-value">—</span>';
      return `<tr>${showSelect?`<td class="select-col"><input type="checkbox" data-select="${esc(r.id)}" aria-label="勾选 ${esc(r.spu)}" ${selectedIds.has(r.id)?'checked':''} ${canApprove(r)?'':'disabled'}></td>`:''}<td>${esc(p?.project||'—')}</td><td><button class="cell-link mono" data-open="${esc(r.id)}">${esc(r.spu)}</button></td><td class="image-cell">${image?`<img src="${image}" alt="${esc(r.spu)} 主图">`:'—'}</td><td class="title-cell" title="${esc(r.title)}"><span>${esc(r.title)}</span></td><td class="asin-cell mono" title="${esc(asins.join('、'))}">${asinCell}</td><td>${esc(p?.productLine||'电器 > 空调')}</td><td class="category-cell" title="${esc(p?.category||r.original)}"><span class="category-text">${esc(p?.category||r.original)}</span><small class="category-en">${esc(englishCategory(p?.category||r.original))}</small></td><td class="category-cell target" title="${esc(r.target)}"><span class="category-text">${esc(r.target)}</span><small class="category-en">${esc(englishCategory(r.target))}</small></td><td>${esc(p?.owner||'—')}</td><td>${esc(r.applicant)}</td><td>${esc(r.submittedAt)}</td><td><button class="progress-link" data-progress="${esc(r.id)}">${esc(statusText(r))}</button></td></tr>`;
    }).join(''):`<tr><td class="empty-row" colspan="${showSelect?13:12}">没有符合条件的申请</td></tr>`;
    $('reviewSelected').disabled=selectedIds.size===0;
    const selectAll=$('selectAllReviews');
    selectAll.disabled=selectable.length===0;
    selectAll.checked=selectable.length>0&&selectable.every(id=>selectedIds.has(id));
    selectAll.indeterminate=selectable.some(id=>selectedIds.has(id))&&!selectAll.checked;
    $('currentPage').textContent=String(page);
    $('prevPage').disabled=page<=1; $('nextPage').disabled=page>=pages;
  }
  function canApprove(r) {
    if (r.status!=='pending') return false;
    const actor=$('actor').value;
    return (r.reviewers||workflow[0].people).includes(actor) && !r.votes.some(v=>v.level===1&&v.who===actor);
  }
  function render() {
    renderTabs(); renderTable();
  }
  function openDialog(id) { $(id).hidden=false; const field=$(id).querySelector('input,select,textarea,button'); field?.focus(); }
  function closeDialogs() { document.querySelectorAll('.dialog-backdrop').forEach(el=>el.hidden=true); pendingDecisionIds=[]; }
  function openProduct(id) {
    const r=data.requests.find(item=>item.id===id);
    if(!r)return;
    if(window.parent!==window)window.parent.postMessage({type:'category-review-open-product',spu:r.spu},'*');
    else note('请从原型系统入口打开商品详情');
  }
  function openProgress(id) {
    const r=data.requests.find(item=>item.id===id);if(!r)return;
    $('progressTitle').textContent='品类审核进度';
    const history=Array.isArray(r.history)?r.history:[];
    const decision=history.slice().reverse().find(h=>/通过|审核驳回/.test(h.action));
    const state=r.status==='approved'?'done':r.status==='rejected'?'failed':r.status==='cancelled'?'cancelled':'current';
    const label=r.status==='approved'?statusText(r):r.status==='rejected'?'审核驳回':r.status==='cancelled'?statusText(r):'待审批';
    const cancellation=r.status==='cancelled'?history.slice().reverse().find(h=>/取消|撤回/.test(h.action)):null;
    const reviewer=r.status==='cancelled'?'--':decision?.who||(r.reviewers||workflow[0].people)[0];
    // 被新申请替代的旧单：把状态说明直接替换成取消原因，不额外加行
    const isSuperseded=r.status==='cancelled'&&r.cancelType==='superseded';
    const noteText=isSuperseded?'已有新品类变更申请，该申请自动取消':(cancellation?.comment||decision?.comment||'--');
    const correctionDetail=r.correctedTarget?`<div class="progress-correction"><div><span>原申请变更品类</span><strong>${esc(r.target)}</strong><small>${esc(englishCategory(r.target))}</small></div><div><span>更正后生效品类</span><strong>${esc(r.correctedTarget)}</strong><small>${esc(englishCategory(r.correctedTarget))}</small></div></div>`:'';
    $('progressContent').innerHTML=`<div class="progress-steps"><div class="progress-step ${state}"><span class="progress-dot"></span><strong>1级审核【${label}】</strong><span>${esc(reviewer)}</span><time>${esc(cancellation?.time||decision?.time||'--')}</time><span>${esc(noteText)}</span></div></div>${correctionDetail}`;
    openDialog('progressDialog');
  }
  function openDecision(ids) {
    const requested=Array.isArray(ids)?ids:[ids];
    const rows=requested.map(id=>data.requests.find(r=>r.id===id)).filter(r=>r&&canApprove(r));
    if(rows.length!==requested.length||!rows.length){note('所选申请中有当前无权限审核的记录，请重新选择');renderTable();return;}
    pendingDecisionIds=rows.map(r=>r.id);
    $('decisionComment').value='';$('decisionError').textContent='';
    $('correctionOption').hidden=rows.length!==1;
    $('decisionCorrect').checked=false;
    $('decisionApprove').textContent='通过';
    $('decisionReject').disabled=false;
    $('decisionRejectHint').hidden=true;
    $('decisionReject').parentElement.tabIndex=-1;
    $('correctionTargetField').hidden=true;
    if(rows.length===1){
      const r=rows[0],current=product(r.spu)?.category||r.original;
      $('correctionTarget').innerHTML='<option value="">请选择更正后的品类</option>'+categoryOptions.filter(category=>category!==r.target&&category!==current).map(category=>`<option value="${esc(category)}">${esc(category)}</option>`).join('');
    }
    openDialog('decisionDialog');
  }
  function fillProduct() { const p=product($('formSpu').value); $('formTitle').value=p?.title||''; $('formCurrent').value=p?.category||''; $('formTarget').innerHTML='<option value="">请选择目标品类</option>'+categoryOptions.filter(c=>c!==p?.category).map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join(''); }
  function initForm() { $('formSpu').innerHTML=data.products.map(p=>`<option value="${esc(p.spu)}">${esc(p.spu)}</option>`).join(''); fillProduct(); }
  function createRequest(p,target,reason,actor,stamp) {
    const id='PL'+stamp.slice(0,10).replace(/-/g,'')+String(Date.now()).slice(-5)+String(Math.floor(Math.random()*1000)).padStart(3,'0');
    data.requests.filter(r=>r.spu===p.spu&&r.status==='pending').forEach(r=>{
      r.status='cancelled';r.cancelType='superseded';r.supersededBy=id;
      r.history.push({time:stamp,who:actor,action:'旧申请自动取消',comment:'新申请已替代，商品仍显示原品类'});
      selectedIds.delete(r.id);
    });
    data.requests.unshift({id,spu:p.spu,title:p.title,applicant:actor,submittedAt:stamp,original:p.category,target,reason,status:'pending',level:1,votes:[],history:[{time:stamp,who:actor,action:'提交变更申请',comment:`当前品类：${p.category}；申请变更为：${target}`}]});
    return id;
  }
  function submitRequest(event) {
    event.preventDefault(); const spu=$('formSpu').value,p=product(spu),actor=$('actor').value,person=people.find(item=>item.name===actor),target=$('formTarget').value,reason=event.currentTarget.elements.reason.value.trim();
    const error=$('formError'); error.textContent='';
    if(!person||(person.role!=='开发'&&person.role!=='运营')){error.textContent='请切换到开发或运营身份发起变更。';return;}
    if(!p||!target||target===p.category||reason.length<8){error.textContent='请选择不同的目标品类，并填写至少 8 个字的变更原因。';return;}
    const hadPending=data.requests.some(r=>r.spu===spu&&r.status==='pending');
    createRequest(p,target,reason,actor,now());
    statusFilter='pending'; save(); closeDialogs(); event.currentTarget.reset(); initForm(); render(); note(hadPending?'旧申请已自动取消，新申请待审核；商品仍展示原品类':'变更申请已提交，商品仍展示原品类');
  }
  function submitDecision(kind) {
    const rows=pendingDecisionIds.map(id=>data.requests.find(r=>r.id===id));
    if(!rows.length||rows.some(r=>!r||!canApprove(r))){closeDialogs();render();note('审核状态已变化，请重新选择');return;}
    const comment=$('decisionComment').value.trim();
    if(kind==='reject'&&!comment){$('decisionError').textContent='拒绝必须填写拒绝原因';$('decisionComment').focus();return;}
    if(kind==='reject'&&$('decisionCorrect').checked)return;
    const corrected=kind==='approve'&&rows.length===1&&$('decisionCorrect').checked;
    const correctedTarget=corrected?$('correctionTarget').value:'';
    if(corrected&&(!categoryOptions.includes(correctedTarget)||correctedTarget===rows[0].target||correctedTarget===(product(rows[0].spu)?.category||rows[0].original))){$('decisionError').textContent='请选择正确的品类路径';$('correctionTarget').focus();return;}
    const actor=$('actor').value,stamp=now();
    rows.forEach(r=>{
      const step=workflow[r.level-1];
      if(kind==='reject'){r.status='rejected';r.history.push({time:stamp,who:actor,action:`${step.name}驳回`,comment});return;}
      r.votes.push({level:r.level,who:actor});
      const count=r.votes.filter(v=>v.level===r.level).length,finished=step.mode==='or'||count===step.people.length;
      let action=`${step.name}通过`;
      if(finished){r.status='approved';const p=product(r.spu);if(corrected){r.correctedTarget=correctedTarget;action=`${step.name}更正后通过`;}if(p)p.category=correctedTarget||r.target;action+='，品类已生效';}
      r.history.push({time:stamp,who:actor,action,comment:comment||(corrected?'':'同意变更')});
    });
    const count=rows.length;
    selectedIds.clear();save();closeDialogs();render();note(corrected?'已更正品类并通过审核':`${count} 条申请已${kind==='reject'?'拒绝':'通过当前级审核'}`);
  }
  function init() {
    initForm(); render(); save();
    window.addEventListener('message', event=>{
      if(event.source!==window.parent)return;
      if(event.data?.type==='category-review-get-state'){publishState();return;}
      if(event.data?.type==='category-review-filter-pending'){
        closeDialogs();selectedIds.clear();statusFilter='pending';page=1;
        document.querySelectorAll('.filter-grid input').forEach(input=>input.value='');
        $('filterSpu').value=event.data.spu||'';
        appliedFilters={spu:$('filterSpu').value};
        render();
        return;
      }
      if(event.data?.type==='category-review-save-spu'){
        const input=event.data.payload||{}, p=product(input.spu), target=input.category, title=String(input.title||'').trim();
        const reply=(ok,message,kind)=>window.parent.postMessage({type:'category-review-save-result',ok,message,kind,spu:input.spu},'*');
        if(!p||!title||!categoryOptions.includes(target)){reply(false,'请填写标题并选择有效品类');return;}
        const changed=target!==p.category;
        const pending=data.requests.find(r=>r.spu===p.spu&&r.status==='pending');
        const newRequest=changed&&(!pending||target!==pending.target);
        p.title=title;
        if(newRequest&&input.approved){
          createRequest(p,target,REASON_EDIT_SPU,p.owner,now());
          statusFilter='pending';
        } else if(changed&&!input.approved) p.category=target;
        save();render();
        reply(true,newRequest&&input.approved?(pending?'旧申请已自动取消，新申请待审核；商品继续显示原品类':'已发起品类审核；商品继续显示原品类'):changed&&!input.approved?'品类已直接保存':'SPU 信息已保存',newRequest&&input.approved?(pending?'updated':'submitted'):changed&&!input.approved?'direct':'ordinary');
        return;
      }
      if(event.data?.type!=='category-review-open-request')return;
      const p=product(event.data.spu); if(!p)return;
      $('requestForm').reset();
      $('formSpu').value=p.spu;
      fillProduct();render();
      $('formError').textContent='';openDialog('requestDialog');
    });
    $('searchButton').addEventListener('click',()=>{appliedFilters={spu:$('filterSpu').value.trim(),project:$('filterProject').value.trim(),owner:$('filterOwner').value.trim(),applicant:$('filterApplicant').value.trim(),reviewer:$('filterReviewer').value.trim(),start:$('filterStart').value,end:$('filterEnd').value};page=1;renderTable();});
    $('resetButton').addEventListener('click',()=>{document.querySelectorAll('.filter-grid input,.filter-grid select').forEach(el=>el.value='');['filterStart','filterEnd'].forEach(id=>$(id).type='text');appliedFilters={};page=1;renderTable();});
    ['filterStart','filterEnd'].forEach(id=>{
      const input=$(id);
      input.addEventListener('focus',()=>{input.readOnly=false;input.type='date';try{input.showPicker();}catch(_){}});
      input.addEventListener('blur',()=>{if(!input.value){input.type='text';input.readOnly=true;}});
    });
    document.querySelectorAll('.filter-grid input').forEach(el=>el.addEventListener('keydown',event=>{if(event.key==='Enter'){$('searchButton').click();}}));
    $('statusTabs').addEventListener('click',event=>{const button=event.target.closest('[data-status]');if(!button)return;selectedIds.clear();statusFilter=button.dataset.status;page=1;render();});
    $('reviewTbody').addEventListener('click',event=>{const open=event.target.closest('[data-open]'),progress=event.target.closest('[data-progress]');if(open)openProduct(open.dataset.open);if(progress)openProgress(progress.dataset.progress);});
    $('reviewTbody').addEventListener('change',event=>{const checkbox=event.target.closest('[data-select]');if(!checkbox)return;if(checkbox.checked)selectedIds.add(checkbox.dataset.select);else selectedIds.delete(checkbox.dataset.select);renderTable();});
    $('selectAllReviews').addEventListener('change',event=>{pageRows().filter(canApprove).forEach(r=>{if(event.target.checked)selectedIds.add(r.id);else selectedIds.delete(r.id);});renderTable();});
    $('reviewSelected').addEventListener('click',()=>openDecision([...selectedIds]));
    $('exportReviews').addEventListener('click',exportReviews);
    $('prevPage').addEventListener('click',()=>{page--;renderTable();});
    $('nextPage').addEventListener('click',()=>{page++;renderTable();});
    $('pageSize').addEventListener('change',event=>{pageSize=Number(event.target.value);page=1;renderTable();});
    $('formSpu').addEventListener('change',fillProduct);
    $('requestForm').addEventListener('submit',submitRequest);
    $('decisionCorrect').addEventListener('change',event=>{$('correctionTargetField').hidden=!event.target.checked;$('decisionApprove').textContent=event.target.checked?'更正后通过':'通过';$('decisionReject').disabled=event.target.checked;$('decisionRejectHint').hidden=!event.target.checked;$('decisionReject').parentElement.tabIndex=event.target.checked?0:-1;$('decisionError').textContent='';});
    $('decisionApprove').addEventListener('click',()=>submitDecision('approve'));
    $('decisionReject').addEventListener('click',()=>submitDecision('reject'));
    document.querySelectorAll('[data-close-dialog]').forEach(el=>el.addEventListener('click',closeDialogs));
    document.querySelectorAll('.dialog-backdrop').forEach(el=>el.addEventListener('click',event=>{if(event.target===el)closeDialogs();}));
    document.addEventListener('keydown',event=>{if(event.key==='Escape')closeDialogs();});
  }
  init();
})();
