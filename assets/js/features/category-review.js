(function () {
  'use strict';
  const STORAGE_KEY = 'starmerx-category-review-demo-v2';
  // 原型映射：正式系统应由“基础配置 → 审批权限”接口返回审批级数、审核人及会签规则。
  const workflow = [
    { name: '一级审核', mode: 'or', people: ['杨若娜', '连真真'] },
    { name: '二级审核', mode: 'and', people: ['孙悦02', '刘敏'] },
    { name: '三级审核', mode: 'or', people: ['莫玉新'] }
  ];
  const people = [
    { name: '孔曼娜', role: '开发' }, { name: '徐青武', role: '开发' },
    { name: '杨若娜', role: '一级审核人' }, { name: '连真真', role: '一级审核人' },
    { name: '孙悦02', role: '二级审核人' }, { name: '刘敏', role: '二级审核人' },
    { name: '莫玉新', role: '三级审核人' }
  ];
  const categoryOptions = [
    '家居、厨具、家装 > 制热、制冷设备 > 移动空调',
    '家居、厨具、家装 > 大家电 > 空调',
    '玩具和游戏 > 娃娃 > 时装娃娃',
    '玩具和游戏 > 娃娃配件 > 娃娃',
    '家居、厨具、家装 > 家具 > 户外家具',
    '家居、厨具、家装 > 庭院 > 遮阳篷',
    '工具和家居装修 > 电动工具 > 清洁设备',
    '工具和家居装修 > 户外动力设备 > 高压清洗机'
  ];
  const englishCategories = [
    'Home & Kitchen > Heating & Cooling > Portable Air Conditioners',
    'Home & Kitchen > Large Appliances > Air Conditioners',
    'Toys & Games > Dolls > Fashion Dolls',
    'Toys & Games > Doll Accessories > Dolls',
    'Home & Kitchen > Furniture > Outdoor Furniture',
    'Home & Kitchen > Patio > Awnings',
    'Tools & Home Improvement > Power Tools > Cleaning Equipment',
    'Tools & Home Improvement > Outdoor Power Equipment > Pressure Washers'
  ];
  const englishCategory = category => englishCategories[categoryOptions.indexOf(category)] || '—';
  const sourceBySpu = Object.fromEntries(spuData.map(item => [item.id, item]));
  function makeProduct(spu, owner, category) {
    const item = sourceBySpu[spu];
    return {spu, title:item.title, project:'B20260530DEQK', productLine:'电器 > 空调', owner, approvedAt:'2026-10-18 15:34', category, region:item.region, score:item.score, purchase:item.purchase, img:item.img};
  }
  const seed = {
    products: [
      makeProduct('PHK_3ES4','孔曼娜',categoryOptions[0]),
      makeProduct('PHK_3ERY','孔曼娜',categoryOptions[0]),
      makeProduct('PHK_3ERV','徐青武',categoryOptions[1]),
      makeProduct('PHK_3ERU','徐青武',categoryOptions[0]),
      makeProduct('PHK_3ERT','孔曼娜',categoryOptions[0]),
      makeProduct('PHK_3EPQ','孔曼娜',categoryOptions[0])
    ],
    requests: [
      { id:'PL20261128001', spu:'PHK_3ES4', title:sourceBySpu.PHK_3ES4.title, applicant:'孔曼娜', submittedAt:'2026-11-28 09:32', original:categoryOptions[0], target:categoryOptions[1], reason:'该款移动空调已经完成 SPU 审核。根据最新商品分类口径，申请将其从制热、制冷设备调整至大家电下的空调类目。', status:'pending', level:1, votes:[], history:[{time:'2026-11-28 09:32', who:'孔曼娜', action:'提交变更申请', comment:'原品类继续生效'}] },
      { id:'PL20261127003', spu:'PHK_3ERY', title:sourceBySpu.PHK_3ERY.title, applicant:'孔曼娜', submittedAt:'2026-11-27 14:08', original:categoryOptions[0], target:categoryOptions[1], reason:'欧规版本与同系列商品保持一致，申请调整到大家电空调类目。', status:'pending', level:2, votes:[{level:1,who:'杨若娜'}], history:[{time:'2026-11-27 14:08',who:'孔曼娜',action:'提交变更申请',comment:'原品类继续生效'},{time:'2026-11-27 16:26',who:'杨若娜',action:'一级审核通过',comment:'分类依据充分'}] },
      { id:'PL20261126002', spu:'PHK_3ERV', title:sourceBySpu.PHK_3ERV.title, applicant:'徐青武', submittedAt:'2026-11-26 11:14', original:categoryOptions[0], target:categoryOptions[1], reason:'商品主要用途为室内制冷制热，申请调整到大家电空调类目。', status:'approved', level:3, votes:[{level:1,who:'连真真'},{level:2,who:'孙悦02'},{level:2,who:'刘敏'},{level:3,who:'莫玉新'}], history:[{time:'2026-11-26 11:14',who:'徐青武',action:'提交变更申请',comment:'原品类继续生效'},{time:'2026-11-26 13:15',who:'连真真',action:'一级审核通过',comment:'同意'},{time:'2026-11-26 15:12',who:'孙悦02',action:'二级审核通过',comment:'品类匹配'},{time:'2026-11-26 16:40',who:'刘敏',action:'二级审核通过',comment:'同意'},{time:'2026-11-27 09:10',who:'莫玉新',action:'三级审核通过，品类已生效',comment:'终审通过'}] },
      { id:'PL20261125001', spu:'PHK_3ERU', title:sourceBySpu.PHK_3ERU.title, applicant:'徐青武', submittedAt:'2026-11-25 10:05', original:categoryOptions[0], target:categoryOptions[1], reason:'申请同步到大家电空调类目。', status:'rejected', level:2, votes:[{level:1,who:'杨若娜'}], history:[{time:'2026-11-25 10:05',who:'徐青武',action:'提交变更申请',comment:'原品类继续生效'},{time:'2026-11-25 12:30',who:'杨若娜',action:'一级审核通过',comment:'提交二级审核'},{time:'2026-11-25 16:22',who:'刘敏',action:'二级审核驳回',comment:'请补充目标类目的匹配依据'}] },
      { id:'PL20261124002', spu:'PHK_3ERT', title:sourceBySpu.PHK_3ERT.title, applicant:'孔曼娜', submittedAt:'2026-11-24 15:40', original:categoryOptions[0], target:categoryOptions[1], reason:'智能款移动空调功能和属性与空调类目一致，申请调整。', status:'pending', level:3, votes:[{level:1,who:'连真真'},{level:2,who:'孙悦02'},{level:2,who:'刘敏'}], history:[{time:'2026-11-24 15:40',who:'孔曼娜',action:'提交变更申请',comment:'原品类继续生效'},{time:'2026-11-24 17:05',who:'连真真',action:'一级审核通过',comment:'同意'},{time:'2026-11-25 10:11',who:'孙悦02',action:'二级审核通过',comment:'同意'},{time:'2026-11-25 11:20',who:'刘敏',action:'二级审核通过',comment:'提交终审'}] }
    ]
  };
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clone = value => JSON.parse(JSON.stringify(value));
  let data;
  try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); data = saved && Array.isArray(saved.products) && Array.isArray(saved.requests) ? saved : clone(seed); } catch (_) { data = clone(seed); }
  spuData.forEach(item=>{if(!data.products.some(p=>p.spu===item.id))data.products.push(makeProduct(item.id,'孔曼娜',categoryOptions[0]));});
  let selectedId = data.requests[0]?.id || null;
  let statusFilter = 'pending';
  let pendingDecisionIds = [];
  const selectedIds = new Set();
  let page = 1;
  let pageSize = 10;
  let appliedFilters = {};
  let toastTimer;
  function publishState() {
    if (window.parent === window) return;
    window.parent.postMessage({type:'category-review-state',products:Object.fromEntries(data.products.map(p=>[p.spu,{category:p.category,title:p.title}])),requests:data.requests.map(r=>({spu:r.spu,status:r.status,level:r.level})),categories:categoryOptions},'*');
  }
  function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (_) {} publishState(); }
  function now() { return new Date().toLocaleString('sv-SE', {hour12:false}).replace('T',' '); }
  function currentRequest() { return data.requests.find(r => r.id === selectedId); }
  function product(spu) { return data.products.find(p => p.spu === spu); }
  function statusText(r) { return r.status === 'pending' ? `待${r.level}级审核` : ({approved:'审核通过',rejected:'审核驳回',draft:'草稿'}[r.status] || r.status); }
  function note(text) { const el=$('toast'); el.textContent=text; el.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'),2800); }
  function renderTabs() {
    const tabs=[['pending','待审核'],['approved','审核通过'],['rejected','审核驳回'],['all','全部']];
    $('statusTabs').innerHTML=tabs.map(([key,label])=>`<button type="button" role="tab" aria-selected="${statusFilter===key}" class="${statusFilter===key?'active':''}" data-status="${key}">${label}<em>${key==='all'?data.requests.length:data.requests.filter(r=>r.status===key).length}</em></button>`).join('');
  }
  function filtered() {
    const f=appliedFilters;
    const includes=(value,query)=>!query||String(value||'').toLowerCase().includes(query.toLowerCase());
    return data.requests.filter(r=>{
      const p=product(r.spu);
      return (statusFilter==='all'||r.status===statusFilter)
        &&includes(r.spu,f.spu)&&includes(p?.project,f.project)&&includes(r.title,f.title)
        &&includes(p?.owner,f.owner)&&includes(r.applicant,f.applicant)
        &&(!f.start||r.submittedAt.slice(0,10)>=f.start)&&(!f.end||r.submittedAt.slice(0,10)<=f.end)
        &&(!f.reviewer||[...r.votes.map(v=>v.who),...(workflow[r.level-1]?.people||[])].some(name=>includes(name,f.reviewer)));
    }).sort((a,b)=>b.submittedAt.localeCompare(a.submittedAt));
  }
  function pageRows() { return filtered().slice((page-1)*pageSize,page*pageSize); }
  function renderTable() {
    const all=filtered(), pages=Math.max(1,Math.ceil(all.length/pageSize)); page=Math.min(page,pages);
    const rows=pageRows();
    const selectable=rows.filter(canApprove).map(r=>r.id);
    [...selectedIds].forEach(id=>{if(!selectable.includes(id))selectedIds.delete(id);});
    $('resultCount').textContent=`共 ${all.length} 条申请`;
    $('reviewTbody').innerHTML=rows.length?rows.map(r=>{
      const p=product(r.spu), item=sourceBySpu[r.spu], image=item&&thumbs[item.img];
      return `<tr><td class="select-col"><input type="checkbox" data-select="${esc(r.id)}" aria-label="勾选 ${esc(r.spu)}" ${selectedIds.has(r.id)?'checked':''} ${canApprove(r)?'':'disabled'}></td><td>${esc(p?.project||'—')}</td><td><button class="cell-link mono" data-open="${esc(r.id)}">${esc(r.spu)}</button></td><td class="image-cell">${image?`<img src="${image}" alt="${esc(r.spu)} 主图">`:'—'}</td><td class="title-cell" title="${esc(r.title)}"><span>${esc(r.title)}</span></td><td>${esc(p?.productLine||'电器 > 空调')}</td><td class="category-cell" title="${esc(p?.category||r.original)}"><span class="category-text">${esc(p?.category||r.original)}</span><small class="category-en">${esc(englishCategory(p?.category||r.original))}</small></td><td class="category-cell target" title="${esc(r.target)}"><span class="category-text">${esc(r.target)}</span><small class="category-en">${esc(englishCategory(r.target))}</small></td><td>${esc(p?.owner||'—')}</td><td>${esc(r.applicant)}</td><td>${esc(r.submittedAt)}</td><td><button class="progress-link" data-progress="${esc(r.id)}">${esc(statusText(r))}</button></td></tr>`;
    }).join(''):'<tr><td class="empty-row" colspan="12">没有符合条件的申请</td></tr>';
    $('reviewSelected').disabled=selectedIds.size===0;
    const selectAll=$('selectAllReviews');
    selectAll.disabled=selectable.length===0;
    selectAll.checked=selectable.length>0&&selectable.every(id=>selectedIds.has(id));
    selectAll.indeterminate=selectable.some(id=>selectedIds.has(id))&&!selectAll.checked;
    $('pageSummary').textContent=all.length?`显示 ${(page-1)*pageSize+1}–${Math.min(page*pageSize,all.length)} 条，共 ${all.length} 条`:'共 0 条';
    $('currentPage').textContent=String(page);
    $('prevPage').disabled=page<=1; $('nextPage').disabled=page>=pages;
  }
  function canApprove(r) {
    if (r.status!=='pending') return false;
    const actor=$('actor').value, step=workflow[r.level-1];
    return !!step && step.people.includes(actor) && !r.votes.some(v=>v.level===r.level&&v.who===actor);
  }
  function stepState(r,i) { const level=i+1; if(r.status==='rejected'&&level===r.level)return 'failed'; if(r.status==='approved'||level<r.level)return 'done'; if(r.status==='pending'&&level===r.level)return 'current'; return ''; }
  function renderDetail() {
    const r=currentRequest(), panel=$('detailPanel');
    if(!r){panel.innerHTML='<div class="detail-empty">选择左侧申请查看详情</div>';return;}
    const p=product(r.spu), live=p?.category || r.original;
    const timeline=`<div class="timeline"><div class="step done"><div class="step-dot">✓</div><strong>提交申请</strong><small>${esc(r.applicant)}</small></div>${workflow.map((s,i)=>{const state=stepState(r,i), votes=r.votes.filter(v=>v.level===i+1).map(v=>v.who);return `<div class="step ${state}"><div class="step-dot">${state==='done'?'✓':state==='failed'?'×':i+1}</div><strong>${s.name}</strong><small>${state==='current'?`待 ${esc(s.people.filter(n=>!votes.includes(n)).join(' / '))}`:votes.length?esc(votes.join('、')):s.mode==='and'?'全部通过':'任一通过'}</small></div>`}).join('')}</div>`;
    panel.innerHTML=`<div class="detail-top"><div class="detail-id"><span>品类变更审核</span><span class="status ${esc(r.status)}">${esc(statusText(r))}</span></div><h2>${esc(r.title)}</h2><div class="detail-subtitle">SPU：<span class="spu">${esc(r.spu)}</span>　·　申请人：${esc(r.applicant)}　·　提交时间：${esc(r.submittedAt)}</div><div class="detail-actions">${canApprove(r)?'<button class="primary" data-decision="review">审核</button>':''}<button data-action="product">查看产品详情</button></div></div><div class="detail-content"><h3 class="section-title">商品与申请信息</h3><div class="info-grid"><div class="info-cell"><label>项目编号</label><div>${esc(p?.project||'—')}</div></div><div class="info-cell"><label>品线</label><div>${esc(p?.productLine||'电器 > 空调')}</div></div><div class="info-cell"><label>商品状态</label><div>SPU 审核已通过</div></div><div class="info-cell"><label>当前开发</label><div>${esc(p?.owner||'—')}</div></div><div class="info-cell"><label>SPU 原审核通过时间</label><div>${esc(p?.approvedAt||'—')}</div></div><div class="info-cell"><label>销售区域 / 规格</label><div>${esc(p?.region||'—')}</div></div><div class="info-cell"><label>采购价（不含税）</label><div>${esc(p?.purchase||'—')} 元</div></div><div class="info-cell"><label>信息质量评分</label><div>${esc(p?.score||'—')}</div></div></div><h3 class="section-title">品类变更对比</h3><div class="category-compare"><div class="category-box"><small>申请前品类</small><strong>${esc(r.original)}</strong><span class="category-en">${esc(englishCategory(r.original))}</span></div><div class="compare-arrow">→</div><div class="category-box target"><small>申请变更品类</small><strong>${esc(r.target)}</strong><span class="category-en">${esc(englishCategory(r.target))}</span></div></div><div class="effective-note ${r.status==='approved'?'done':''}">当前商品展示品类：<strong>${esc(live)}</strong>${r.status==='pending'?'。审核中暂不切换。':r.status==='rejected'?'。申请已驳回，原品类保持不变。':r.status==='approved'?'。本次申请已通过终审。':''}</div><h3 class="section-title">变更原因</h3><div class="reason">${esc(r.reason)}</div><h3 class="section-title">审批进度</h3>${timeline}<div class="audit-log">${r.history.slice().reverse().map(h=>`<div class="log-row"><time>${esc(h.time)}</time><div><b>${esc(h.who)} · ${esc(h.action)}</b>${h.comment?`<br>${esc(h.comment)}`:''}</div></div>`).join('')}</div><div class="permission-note">审核按钮仅对基础配置中当前级数的审核人开放；二级会签需要两位审核人全部通过。</div></div>`;
  }
  function render() {
    const isDeveloper=people.find(p=>p.name===$('actor').value)?.role==='开发';
    $('newRequest').disabled=!isDeveloper;
    $('newRequest').title=isDeveloper?'发起已审核 SPU 的品类变更':'仅开发身份可发起品类变更';
    renderTabs(); renderTable(); renderDetail();
  }
  function openDialog(id) { $(id).hidden=false; const field=$(id).querySelector('input,select,textarea,button'); field?.focus(); }
  function closeDialogs() { document.querySelectorAll('.dialog-backdrop').forEach(el=>el.hidden=true); pendingDecisionIds=[]; }
  function openDetail(id) { selectedId=id; renderDetail(); $('detailDrawer').hidden=false; }
  function closeDetail() { $('detailDrawer').hidden=true; }
  function openProgress(id) {
    const r=data.requests.find(item=>item.id===id);if(!r)return;
    $('progressTitle').textContent=`${r.spu} 品类审核进度`;
    $('progressContent').innerHTML=`<div class="progress-steps">${workflow.map((step,i)=>{
      const state=stepState(r,i),votes=r.votes.filter(v=>v.level===i+1).map(v=>v.who);
      const label=state==='done'?'已通过':state==='failed'?'已驳回':state==='current'?'待审批':'待处理';
      return `<div class="progress-step ${state}"><span class="progress-dot">${state==='done'?'✓':state==='failed'?'×':''}</span><strong>${i+1}级审核【${label}】</strong><span>${esc(votes.join('、')||step.people.join('、'))}</span></div>`;
    }).join('')}</div>`;
    openDialog('progressDialog');
  }
  function openDecision(ids) {
    const requested=Array.isArray(ids)?ids:[ids];
    const rows=requested.map(id=>data.requests.find(r=>r.id===id)).filter(r=>r&&canApprove(r));
    if(rows.length!==requested.length||!rows.length){note('所选申请中有当前无权限审核的记录，请重新选择');renderTable();return;}
    pendingDecisionIds=rows.map(r=>r.id);
    $('decisionSummary').textContent=rows.length===1?`当前审核：${rows[0].spu}`:`已选择 ${rows.length} 条申请，将统一进行审批。`;
    $('decisionComment').value='';$('decisionError').textContent='';
    openDialog('decisionDialog');
  }
  function fillProduct() { const p=product($('formSpu').value); $('formTitle').value=p?.title||''; $('formCurrent').value=p?.category||''; $('formTarget').innerHTML='<option value="">请选择目标品类</option>'+categoryOptions.filter(c=>c!==p?.category).map(c=>`<option value="${esc(c)}">${esc(c)}</option>`).join(''); }
  function initForm() { $('formSpu').innerHTML=data.products.map(p=>`<option value="${esc(p.spu)}">${esc(p.spu)}</option>`).join(''); fillProduct(); }
  function submitRequest(event) {
    event.preventDefault(); const actor=$('actor').value, person=people.find(p=>p.name===actor), spu=$('formSpu').value,p=product(spu),target=$('formTarget').value,reason=event.currentTarget.elements.reason.value.trim();
    const error=$('formError'); error.textContent='';
    if(person?.role!=='开发'){error.textContent='请切换到开发身份发起变更。';return;}
    if(!p||!target||target===p.category||reason.length<8){error.textContent='请选择不同的目标品类，并填写至少 8 个字的变更原因。';return;}
    if(data.requests.some(r=>r.spu===spu&&r.status==='pending')){error.textContent='该 SPU 已有在审申请，请等待本次审核结束。';return;}
    const stamp=now(), id='PL'+stamp.slice(0,10).replace(/-/g,'')+String(Date.now()).slice(-5);
    const r={id,spu,title:p.title,applicant:actor,submittedAt:stamp,original:p.category,target,reason,status:'pending',level:1,votes:[],history:[{time:stamp,who:actor,action:'提交变更申请',comment:'原品类继续生效'}]};
    data.requests.unshift(r); selectedId=id; statusFilter='all'; save(); closeDialogs(); event.currentTarget.reset(); initForm(); render(); note('变更申请已提交，商品仍展示原品类');
  }
  function submitDecision(kind) {
    const rows=pendingDecisionIds.map(id=>data.requests.find(r=>r.id===id));
    if(!rows.length||rows.some(r=>!r||!canApprove(r))){closeDialogs();render();note('审核状态已变化，请重新选择');return;}
    const comment=$('decisionComment').value.trim();
    if(kind==='reject'&&!comment){$('decisionError').textContent='拒绝必须填写拒绝原因';$('decisionComment').focus();return;}
    const actor=$('actor').value,stamp=now();
    rows.forEach(r=>{
      const step=workflow[r.level-1];
      if(kind==='reject'){r.status='rejected';r.history.push({time:stamp,who:actor,action:`${step.name}驳回`,comment});return;}
      r.votes.push({level:r.level,who:actor});
      const count=r.votes.filter(v=>v.level===r.level).length,finished=step.mode==='or'||count===step.people.length;
      let action=`${step.name}通过`;
      if(finished&&r.level===workflow.length){r.status='approved';const p=product(r.spu);if(p)p.category=r.target;action+='，品类已生效';}
      else if(finished)r.level++;
      r.history.push({time:stamp,who:actor,action,comment:comment||'同意变更'});
    });
    const count=rows.length;
    selectedIds.clear();save();closeDialogs();render();note(`${count} 条申请已${kind==='reject'?'拒绝':'通过当前级审核'}`);
  }
  function init() {
    $('actor').innerHTML=people.map(p=>`<option value="${esc(p.name)}">${esc(p.name)} · ${esc(p.role)}</option>`).join('');
    $('actor').value='杨若娜'; initForm(); render(); publishState();
    window.addEventListener('message', event=>{
      if(event.source!==window.parent)return;
      if(event.data?.type==='category-review-get-state'){publishState();return;}
      if(event.data?.type==='category-review-save-spu'){
        const input=event.data.payload||{}, p=product(input.spu), target=input.category, title=String(input.title||'').trim();
        const reply=(ok,message,kind)=>window.parent.postMessage({type:'category-review-save-result',ok,message,kind,spu:input.spu},'*');
        if(!p||!title||!categoryOptions.includes(target)){reply(false,'请填写标题并选择有效品类');return;}
        const changed=target!==p.category;
        if(changed&&data.requests.some(r=>r.spu===p.spu&&r.status==='pending')){reply(false,'该 SPU 已有在审品类申请，请等待审核结束');return;}
        p.title=title;
        if(changed&&input.approved){
          const stamp=now(), id='PL'+stamp.slice(0,10).replace(/-/g,'')+String(Date.now()).slice(-5);
          const r={id,spu:p.spu,title,applicant:p.owner,submittedAt:stamp,original:p.category,target,reason:'开发在 SPU 编辑页调整产品品类，并在保存时确认提交审核。',status:'pending',level:1,votes:[],history:[{time:stamp,who:p.owner,action:'编辑 SPU 后提交品类变更',comment:'原品类继续生效'}]};
          data.requests.unshift(r);selectedId=id;statusFilter='all';
        } else if(changed) p.category=target;
        save();render();
        reply(true,changed&&input.approved?'已发起品类审核；商品继续显示原品类':changed?'品类已直接保存':'SPU 信息已保存',changed&&input.approved?'submitted':changed?'direct':'ordinary');
        return;
      }
      if(event.data?.type!=='category-review-open-request')return;
      const p=product(event.data.spu); if(!p)return;
      $('actor').value=p.owner;
      $('requestForm').reset();
      $('formSpu').value=p.spu;
      fillProduct();render();
      $('formError').textContent='';openDialog('requestDialog');
    });
    $('actor').addEventListener('change',()=>{selectedIds.clear();page=1;render();});
    $('searchButton').addEventListener('click',()=>{appliedFilters={spu:$('filterSpu').value.trim(),project:$('filterProject').value.trim(),title:$('filterTitle').value.trim(),owner:$('filterOwner').value.trim(),applicant:$('filterApplicant').value.trim(),reviewer:$('filterReviewer').value.trim(),start:$('filterStart').value,end:$('filterEnd').value};page=1;renderTable();});
    $('resetButton').addEventListener('click',()=>{document.querySelectorAll('.filter-grid input,.filter-grid select').forEach(el=>el.value='');appliedFilters={};page=1;renderTable();});
    document.querySelectorAll('.filter-grid input').forEach(el=>el.addEventListener('keydown',event=>{if(event.key==='Enter'){$('searchButton').click();}}));
    $('statusTabs').addEventListener('click',event=>{const button=event.target.closest('[data-status]');if(!button)return;selectedIds.clear();statusFilter=button.dataset.status;page=1;render();});
    $('reviewTbody').addEventListener('click',event=>{const open=event.target.closest('[data-open]'),progress=event.target.closest('[data-progress]');if(open)openDetail(open.dataset.open);if(progress)openProgress(progress.dataset.progress);});
    $('reviewTbody').addEventListener('change',event=>{const checkbox=event.target.closest('[data-select]');if(!checkbox)return;if(checkbox.checked)selectedIds.add(checkbox.dataset.select);else selectedIds.delete(checkbox.dataset.select);renderTable();});
    $('selectAllReviews').addEventListener('change',event=>{pageRows().filter(canApprove).forEach(r=>{if(event.target.checked)selectedIds.add(r.id);else selectedIds.delete(r.id);});renderTable();});
    $('reviewSelected').addEventListener('click',()=>openDecision([...selectedIds]));
    $('prevPage').addEventListener('click',()=>{page--;renderTable();});
    $('nextPage').addEventListener('click',()=>{page++;renderTable();});
    $('pageSize').addEventListener('change',event=>{pageSize=Number(event.target.value);page=1;renderTable();});
    $('closeDetail').addEventListener('click',closeDetail);
    $('detailDrawer').addEventListener('click',event=>{if(event.target===$('detailDrawer'))closeDetail();});
    $('detailPanel').addEventListener('click',event=>{const decision=event.target.closest('[data-decision]');if(decision){const r=currentRequest();if(r)openDecision(r.id);return;}
      if(event.target.closest('[data-action="product"]')){const r=currentRequest();if(r&&window.parent!==window){closeDetail();window.parent.postMessage({type:'category-review-open-product',spu:r.spu},'*');}else note('请从总入口打开此页以跳转产品详情');return;}
    });
    $('newRequest').addEventListener('click',()=>{$('formError').textContent='';$('requestForm').reset();fillProduct();openDialog('requestDialog');});
    $('formSpu').addEventListener('change',fillProduct);
    $('requestForm').addEventListener('submit',submitRequest);
    $('decisionApprove').addEventListener('click',()=>submitDecision('approve'));
    $('decisionReject').addEventListener('click',()=>submitDecision('reject'));
    $('viewRule').addEventListener('click',()=>openDialog('ruleDialog'));
    $('ruleSteps').innerHTML=workflow.map((step,i)=>`<div class="config-step"><strong>${i+1} · ${step.name}</strong><p>审核人：${esc(step.people.join('、'))}　｜　通过规则：${step.mode==='and'?'全部通过（会签）':'任一通过（或签）'}</p></div>`).join('');
    document.querySelectorAll('[data-close-dialog]').forEach(el=>el.addEventListener('click',closeDialogs));
    document.querySelectorAll('.dialog-backdrop').forEach(el=>el.addEventListener('click',event=>{if(event.target===el)closeDialogs();}));
    document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeDialogs();closeDetail();}});
  }
  init();
})();
