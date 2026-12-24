(function () {
  'use strict';
  const KEY = 'category-config-demo-v1';
  const seed = window.categoryConfigSeed || [];
  const seedById = new Map(seed.map(item => [item.id, item]));
  const catalog = window.productLineCatalog || [];
  const $ = id => document.getElementById(id);
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) {}
  const records = seed.map(item => ({...item, ...(saved[item.id] || {}), lines: (saved[item.id] || {}).lines || [], note: (saved[item.id] || {}).note || ''}));
  for (const item of Object.values(saved)) if (!records.some(x => x.id === item.id)) records.push(item);
  const byId = new Map(records.map(item => [item.id, item]));
  let parentId = '', page = 1, editingId = null;
  const PAGE_SIZE = 80;
  function persist() {
    const changes = {};
    for (const item of records) {
      const original = seedById.get(item.id);
      if (!original || item.name !== original.name || item.parentId !== original.parentId || item.status !== original.status || item.note || item.lines.length) changes[item.id] = item;
    }
    try { localStorage.setItem(KEY, JSON.stringify(changes)); } catch (_) { alert('浏览器存储空间不足，请先导出配置保存。'); }
  }
  function childrenOf(id) { return records.filter(x => x.parentId === id); }
  function pathFor(parent, name) { return parent ? parent.path + '>' + name : name; }
  function updateDescendants(item) {
    for (const child of records) if (child.parentId === item.id) {
      child.path = pathFor(item, child.name);
      updateDescendants(child);
    }
  }
  function currentRows() {
    const q = $('query').value.trim().toLowerCase();
    const status = $('status').value, line = $('line').value;
    return records.filter(item => {
      if (!q && item.parentId !== parentId) return false;
      if (q && ![item.name,item.id,item.path].some(v => String(v).toLowerCase().includes(q))) return false;
      if (status && item.status !== status) return false;
      if (line === 'linked' && !item.lines.length) return false;
      if (line === 'unlinked' && item.lines.length) return false;
      return true;
    });
  }
  function renderCrumb() {
    const chain = []; let item = byId.get(parentId);
    while (item) { chain.unshift(item); item = byId.get(item.parentId); }
    $('crumb').innerHTML = '<button data-parent="">全部品类</button>' + chain.map(x => ' <span>›</span> <button data-parent="' + escapeHtml(x.id) + '">' + escapeHtml(x.name) + '</button>').join('');
    $('crumb').querySelectorAll('button').forEach(button => button.onclick = () => { parentId = button.dataset.parent; page = 1; $('query').value = ''; render(); });
  }
  function render() {
    $('statAll').textContent = records.length.toLocaleString();
    $('statActive').textContent = records.filter(x => x.status === '启用').length.toLocaleString();
    $('statPending').textContent = records.filter(x => x.status === '待删除').length.toLocaleString();
    $('statLinked').textContent = records.filter(x => x.lines.length).length.toLocaleString();
    renderCrumb();
    const filtered = currentRows(); const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    page = Math.min(page, pages);
    $('resultCount').textContent = '共 ' + filtered.length.toLocaleString() + ' 个品类';
    $('pageInfo').textContent = page + ' / ' + pages + ' 页';
    $('prevBtn').disabled = page <= 1; $('nextBtn').disabled = page >= pages;
    const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    $('rows').innerHTML = visible.map(item => {
      const children = childrenOf(item.id).length;
      const lineNames = item.lines.map(code => catalog.find(x => x.code === code)?.name || code).join('、');
      return '<tr><td><button class="name-btn" data-open="' + escapeHtml(item.id) + '">' + (children ? '▸ ' : '  ') + escapeHtml(item.name) + '</button></td>' +
        '<td class="muted">' + escapeHtml(item.id) + '</td><td>第' + item.level + '级</td><td class="path" title="' + escapeHtml(item.path) + '">' + escapeHtml(item.path) + '</td>' +
        '<td>' + children + '</td><td title="' + escapeHtml(lineNames) + '">' + escapeHtml(lineNames || '未配置') + '</td><td><span class="pill ' + (item.status === '待删除' ? 'pending' : item.status === '停用' ? 'off' : '') + '">' + escapeHtml(item.status) + '</span></td>' +
        '<td class="muted" title="' + escapeHtml(item.note) + '">' + escapeHtml(item.note || '—') + '</td><td><button class="edit" data-edit="' + escapeHtml(item.id) + '">编辑</button></td></tr>';
    }).join('') || '<tr><td colspan="9" class="empty">暂无符合条件的品类</td></tr>';
    $('rows').querySelectorAll('[data-open]').forEach(button => button.onclick = () => {
      const id = button.dataset.open;
      if (!records.some(x => x.parentId === id)) { openForm(id); return; }
      parentId = id; page = 1; $('query').value = ''; render();
    });
    $('rows').querySelectorAll('[data-edit]').forEach(button => button.onclick = () => openForm(button.dataset.edit));
  }
  function openForm(id) {
    editingId = id || null;
    const item = id ? byId.get(id) : null;
    $('form').reset(); $('formTitle').textContent = item ? '编辑品类' : '新增品类';
    $('fId').value = item?.id || ''; $('fId').readOnly = Boolean(item);
    $('fName').value = item?.name || '';
    $('fParent').value = item?.parentId || parentId;
    $('fStatus').value = item?.status || '启用';
    $('fNote').value = item?.note || '';
    $('parentOptions').innerHTML = records.filter(x => x.level < 6 && x.id !== id && (x.level === 1 || x.parentId === parentId || x.id === item?.parentId)).map(x => '<option value="' + escapeHtml(x.id) + '" label="' + escapeHtml(x.path) + '"></option>').join('');
    $('fLines').innerHTML = catalog.filter(x => !x.parentName && !x.parent).map(x => '<option value="' + escapeHtml(x.code) + '"' + (item?.lines.includes(x.code) ? ' selected' : '') + '>' + escapeHtml(x.name) + '（' + escapeHtml(x.code) + '）</option>').join('');
    $('shade').hidden = false; $('fName').focus();
  }
  function closeForm() { $('shade').hidden = true; }
  $('form').onsubmit = event => {
    event.preventDefault();
    const id = $('fId').value.trim(), name = $('fName').value.trim(), nextParentId = $('fParent').value.trim();
    const parent = nextParentId ? byId.get(nextParentId) : null;
    if (!name || !id) return;
    if (!editingId && byId.has(id)) return alert('品类编码已存在');
    if (nextParentId && !parent) return alert('上级品类编码不存在');
    if (parent && (parent.id === id || (editingId && parent.path.startsWith(byId.get(id).path + '>')))) return alert('不能把品类放到自身或子品类下面');
    const duplicate = records.some(x => x.id !== id && x.parentId === nextParentId && x.name === name);
    if (duplicate) return alert('同一上级品类下已存在同名品类');
    const item = editingId ? byId.get(editingId) : {id, leaf: true};
    item.name = name; item.parentId = nextParentId; item.path = pathFor(parent, name);
    item.level = parent ? parent.level + 1 : 1; item.status = $('fStatus').value;
    item.note = $('fNote').value.trim(); item.lines = [...$('fLines').selectedOptions].map(x => x.value);
    if (!editingId) { records.push(item); byId.set(id, item); }
    if (parent) parent.leaf = false;
    updateDescendants(item); persist(); closeForm(); render();
  };
  $('addBtn').onclick = () => openForm(); $('cancelBtn').onclick = closeForm;
  $('shade').onclick = event => { if (event.target === $('shade')) closeForm(); };
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeForm(); });
  $('query').oninput = () => { page = 1; render(); };
  $('status').onchange = $('line').onchange = () => { page = 1; render(); };
  $('resetBtn').onclick = () => { $('query').value = ''; $('status').value = ''; $('line').value = ''; parentId = ''; page = 1; render(); };
  $('prevBtn').onclick = () => { page--; render(); }; $('nextBtn').onclick = () => { page++; render(); };
  $('exportBtn').onclick = () => {
    const keys = ['id','parentId','name','path','level','status','lines','note'];
    const headers = ['品类编码','上级品类编码','品类名称','完整路径','层级','状态','适用品线编码','备注'];
    const csv = '\ufeff' + [headers,...records.map(x => keys.map(k => k === 'lines' ? x.lines.join('|') : x[k]))].map(row => row.map(v => '"' + String(v ?? '').replaceAll('"','""') + '"').join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], {type:'text/csv;charset=utf-8'}));
    const a = document.createElement('a'); a.href = url; a.download = '品类配置.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  render();
})();
