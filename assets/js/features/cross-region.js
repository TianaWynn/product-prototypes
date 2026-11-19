/* 开发手动维护同一产品的区域版本 SPU。 */
let relationBaseSpu = '';
let relationSelectedSpus = new Set();

function relationSpuSummary(item) {
  return `<div class="relation-current">
    <img src="${thumbs[item.img]}" alt="${escapeHtml(item.id)} 主图">
    <div class="relation-current-main"><div class="relation-current-label">当前 SPU</div>
      <div class="relation-current-meta"><strong>${escapeHtml(item.id)}</strong><span>${escapeHtml(item.region || '区域未填写')}</span></div>
      <div class="relation-current-title" title="${escapeHtml(item.title || '')}">${escapeHtml(item.title || '')}</div></div></div>`;
}

function showRelationModal(title, body, footer) {
  showModal(title, body, footer, false);
  document.getElementById('modal').classList.add('modal-relation');
}

function openSpuRelation(id) {
  const item = getSpu(id);
  if (!item) return;
  relationBaseSpu = id;
  const members = item.group && groupInfo[item.group]?.members
    ? groupInfo[item.group].members.filter(mid => mid !== id).map(getSpu).filter(Boolean)
    : [];
  if (!members.length) {
    openSpuRelationPick(id);
    return;
  }
  const rows = members.map(member => `<div class="relation-linked-item">
    <img src="${thumbs[member.img]}" alt="${escapeHtml(member.id)} 主图">
    <strong>${escapeHtml(member.id)}</strong>
    <div class="relation-linked-title" title="${escapeHtml(member.title || '')}">${escapeHtml(member.title || '')}</div>
    <span>${escapeHtml(member.region || '区域未填写')}</span>
    <button type="button" class="btn-text" onclick="unlinkSpu('${member.id}','${id}')">解除关联</button>
  </div>`).join('');
  showRelationModal('区域版本 SPU',
    relationSpuSummary(item) + `<div class="relation-section-title">已关联的 SPU（${members.length}）</div><div class="relation-linked-list"><div class="relation-linked-head"><span>主图</span><span>SPU</span><span>标题</span><span>区域</span><span>操作</span></div>${rows}</div>`,
    `<button onclick="closeModal()">关闭</button><button class="btn-primary" onclick="openSpuRelationPick('${id}')">添加关联 SPU</button>`);
}

function relationCandidates() {
  const base = getSpu(relationBaseSpu);
  if (!base) return [];
  // 候选属于当前项目，与项目列表的搜索、筛选和分页状态无关。
  const source = spuData;
  return source.filter(item => {
    if (item.id === base.id || (base.group && item.group === base.group)) return false;
    if (base.group && item.group && item.group !== base.group) return false;
    return true;
  });
}

function relationCandidateHtml() {
  const candidates = relationCandidates();
  const base=getSpu(relationBaseSpu);
  const selectedGroup=base?.group||[...relationSelectedSpus].map(id=>getSpu(id)?.group).find(Boolean)||'';
  const rows = candidates.map(item => {
    const disabled=!!(selectedGroup&&item.group&&item.group!==selectedGroup);
    return `<label class="relation-candidate ${relationSelectedSpus.has(item.id) ? 'selected' : ''} ${disabled?'disabled':''}">
    <input type="checkbox" value="${escapeHtml(item.id)}" ${relationSelectedSpus.has(item.id) ? 'checked' : ''} ${disabled?'disabled':''} onchange="selectRelationCandidate('${item.id}',this.checked)">
    <span class="relation-check-mark" aria-hidden="true"></span>
    <img src="${thumbs[item.img]}" alt="${escapeHtml(item.id)} 主图">
    <strong>${escapeHtml(item.id)}</strong>
    <span class="relation-candidate-title" title="${escapeHtml(item.title || '')}">${escapeHtml(item.title || '')}</span>
    <span class="relation-candidate-region">${escapeHtml(item.region || '区域未填写')}</span>
    <span class="relation-candidate-status">${disabled?'其他关联组':item.group?'已有关联组':'未关联'}</span>
  </label>`;
  }).join('');
  return candidates.length ? `<div class="relation-candidate-head"><span>选择</span><span>主图</span><span>SPU</span><span>标题</span><span>区域</span><span>状态</span></div>${rows}` : '<div class="empty">没有找到可关联的 SPU</div>';
}

function openSpuRelationPick(id) {
  const item = getSpu(id);
  if (!item) return;
  relationBaseSpu = id;
  relationSelectedSpus = new Set();
  const body = relationSpuSummary(item) + `
    <div class="relation-section-title"><span id="relationCandidateLabel">当前项目可选 SPU</span>（<span id="relationCandidateCount">${relationCandidates().length}</span>）</div>
    <div id="relationCandidateList" class="relation-candidate-list">${relationCandidateHtml()}</div>
    <div class="relation-help">确认核心产品相同、区域版本不同后，再建立关联。</div>`;
  const back = item.group ? `openSpuRelation('${id}')` : 'closeModal()';
  showRelationModal('关联区域版本 SPU', body,
    `<span class="small-note relation-selected-count">已选 <b id="relationSelectedCount">0</b> 个</span><button onclick="${back}">取消</button><button id="confirmSpuRelation" class="btn-primary" onclick="saveSpuRelation()" disabled>确认关联</button>`);
}

function renderRelationCandidates() {
  const list = document.getElementById('relationCandidateList');
  if (list) list.innerHTML = relationCandidateHtml();
  const count = document.getElementById('relationCandidateCount');
  if (count) count.textContent = relationCandidates().length;
  const button = document.getElementById('confirmSpuRelation');
  if (button) {button.disabled = !relationSelectedSpus.size;button.textContent=`确认关联（${relationSelectedSpus.size}）`;}
  const selectedCount=document.getElementById('relationSelectedCount');
  if(selectedCount)selectedCount.textContent=relationSelectedSpus.size;
}

function selectRelationCandidate(id,checked) {
  if(checked)relationSelectedSpus.add(id);
  else relationSelectedSpus.delete(id);
  renderRelationCandidates();
}

function linkSpus(id, otherId) {
  const a = getSpu(id), b = getSpu(otherId);
  if (!a || !b || a.id === b.id || (a.group && b.group && a.group !== b.group)) return false;
  const groupId = a.group || b.group || 'GRP-' + String(nextGroupNumber++).padStart(3, '0');
  if (!groupInfo[groupId]) groupInfo[groupId] = {
    name: '区域版本 SPU', note: '由开发手动关联', created: new Date().toISOString().slice(0, 10), members: []
  };
  for (const item of [a, b]) {
    if (!groupInfo[groupId].members.includes(item.id)) groupInfo[groupId].members.push(item.id);
    item.group = groupId;
    item.status = 'linked';
    item.candidates = [];
  }
  return true;
}

function saveSpuRelation(mode='legacy') {
  const id = relationBaseSpu, base=getSpu(id);
  const selected=[...relationSelectedSpus].map(getSpu).filter(Boolean);
  if (!base || !selected.length) {
    toast('请先选择要关联的 SPU');
    return;
  }
  const groups=new Set([base.group,...selected.map(item=>item.group)].filter(Boolean));
  if(groups.size>1 || selected.some(item=>item.id===id || (base.group&&item.group===base.group))){
    toast('所选 SPU 属于不同关联组，请调整选择');
    return;
  }
  // 若同时选择了已有组和未关联项，先加入已有组，再追加未关联项。
  selected.sort((a,b)=>Number(!!b.group)-Number(!!a.group)).forEach(item=>linkSpus(id,item.id));
  renderTable();
  if(mode==='product'){
    relationSelectedSpus=new Set();
    productSpuPickerOpen=false;
    renderProductDetail(activeProductSpu);
    productRelationManagerTab='spu';
    renderProductSpuManager();
  }else openSpuRelation(id);
  toast(`已关联 ${selected.length} 个区域版本 SPU（原型模拟）`);
}

function unlinkSpu(memberId, baseId, mode='legacy') {
  const base = getSpu(baseId), member = getSpu(memberId);
  const groupId = base?.group, group = groupId && groupInfo[groupId];
  if (!group || !member || member.group !== groupId || memberId === baseId) return;
  // 解除 SPU 关系时，同步移除它与原组成员之间的跨 SPU SKU 对应关系。
  if (typeof skuMappingBySku !== 'undefined' && typeof findSkuRecord === 'function') {
    const formerMembers = new Set(group.members.filter(id => id !== memberId));
    for (const [code, linkedCodes] of Object.entries(skuMappingBySku)) {
      const source = findSkuRecord(code);
      if (!source) continue;
      skuMappingBySku[code] = linkedCodes.filter(linkedCode => {
        const target = findSkuRecord(linkedCode);
        return !target || !((source.spu === memberId && formerMembers.has(target.spu)) ||
          (target.spu === memberId && formerMembers.has(source.spu)));
      });
    }
  }
  group.members = group.members.filter(id => id !== memberId);
  member.group = '';
  member.status = 'none';
  if (group.members.length < 2) {
    group.members.forEach(id => {
      const item = getSpu(id);
      if (item) { item.group = ''; item.status = 'none'; }
    });
    delete groupInfo[groupId];
  }
  renderTable();
  if(mode==='product'){
    renderProductDetail(activeProductSpu);
    const current=activeSkuRecord();
    skuManagerPicked=new Set(current?skuMappingBySku[current.code]||[]:[]);
    renderProductSpuManager();
  }else if (base.group) openSpuRelation(baseId);
  else closeModal();
  toast('已解除关联（原型模拟）');
}

/* 兼容产品详情旧示意入口；项目详情只使用上面的单列入口。 */
function openCandidate(id) { openSpuRelationPick(id); }
function openGroup(id) { openSpuRelation(id); }
function openManual(id) { openSpuRelationPick(id); }
