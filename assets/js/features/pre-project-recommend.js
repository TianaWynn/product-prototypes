/* 预立项弹窗的本地推荐演示。真实系统应由后端调用模型并校验品线编码。 */
(function () {
  let catalog = [];
  let byCode = new Map();
  const nameInput = document.getElementById('name');
  const lineSelect = document.getElementById('formLine');
  const recommendBox = document.getElementById('recommendBox');
  const recommendButton = document.getElementById('recommendBtn');
  if (!nameInput || !lineSelect || !recommendBox || !recommendButton) return;

  function path(item) { return item.parentName ? item.parentName + ' → ' + item.name : item.name; }
  function escapeHtml(value) { return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function clean(value) { return String(value || '').toLowerCase().replace(/[\s\p{P}\p{S}]+/gu, ''); }
  function pairs(value) {
    const text = clean(value), result = new Set();
    for (let i = 0; i < text.length - 1; i++) result.add(text.slice(i, i + 2));
    return result;
  }
  function scoreRecord(query, item) {
    const q = clean(query), n = clean(item.name), note = clean(item.note), parent = clean(item.parentName);
    if (!q || !n) return 0;
    let score = 0;
    if (q.includes(n) && n.length >= 2) score += 11 + Math.min(n.length, 6);
    if (n.includes(q) && q.length >= 2) score += 9;
    const queryPairs = pairs(q), namePairs = pairs(n), notePairs = pairs(note), parentPairs = pairs(parent);
    for (const pair of queryPairs) {
      if (namePairs.has(pair)) score += 4;
      else if (parentPairs.has(pair)) score += 1.6;
      else if (notePairs.has(pair)) score += 0.6;
    }
    // 配置备注中的明确归属规则，优先于泛化的“所有电器/家具”等描述。
    if (/宠物|猫|狗|家禽/.test(q) && (item.parentName === '宠物用品' || item.name === '宠物用品')) score += 4;
    if (/庭院|草坪|割草|园艺|种植/.test(q) && (item.parentName === '庭院草坪园艺' || item.name === '庭院草坪园艺')) score += 4;
    if (/户外|庭院/.test(q) && item.parentName === '户外家具') score += 3;
    if (/户外|庭院/.test(q) && item.name === '户外家具') score += 5;
    if (/轮胎|车胎/.test(q) && item.parentName === '轮胎') score += 5;
    if (/泳衣|泳裤|泳装/.test(q) && item.name === '泳装') score += 12;
    if (/拳击|哑铃|跑步机|健身/.test(q) && item.name === '健身器材' && item.parentName === '运动户外休闲') score += 16;
    if (/割草|修枝|修剪|吹叶|落叶/.test(q) && item.name === '庭院工具' && item.parentName === '庭院草坪园艺') score += 17;
    if (/喂食器|饮水机|猫砂盆|自动喂食/.test(q) && item.name === '宠物电器' && item.parentName === '宠物用品') score += 17;
    if (item.parentCode && !byCode.has(item.parentCode)) score -= 3;
    return score;
  }
  function rank(query) {
    const q = clean(query);
    if (q.length < 3 || /^(新品|新项目|项目|测试|待定|其他)$/.test(q)) return [];
    const rows = catalog.map(item => ({item, score: scoreRecord(query, item)})).filter(row => row.score >= 4);
    rows.sort((a, b) => b.score - a.score || Number(!!b.item.parentCode) - Number(!!a.item.parentCode));
    const cutoff = rows.length ? Math.max(5, rows[0].score * 0.7) : Infinity;
    // 同一分支优先保留更具体的二级品线，避免推荐项被父级占满。
    const picked = [];
    for (const row of rows) {
      if (row.score < cutoff) break;
      if (picked.some(other => other.item.code === row.item.parentCode || row.item.code === other.item.parentCode)) continue;
      picked.push(row);
      if (picked.length === 3) break;
    }
    return picked;
  }
  window.getProductLineRecommendations = rank;

  function refreshCatalog() {
    let stored = null;
    try { stored = JSON.parse(localStorage.getItem('product-line-config-demo-v1')); } catch (e) {}
    catalog = (Array.isArray(stored) && stored.length ? stored : (window.productLineCatalog || []))
      .filter(item => item.status === '启用');
    byCode = new Map(catalog.map(item => [item.code, item]));
    const previous = lineSelect.value;
    const roots = catalog.filter(item => !item.parentCode);
    lineSelect.innerHTML = '<option value="" selected disabled>请选择</option>' + roots.map(root => {
      const children = catalog.filter(item => item.parentCode === root.code);
      return '<option value="' + escapeHtml(root.code) + '" data-code="' + escapeHtml(root.code) + '">' + escapeHtml(root.name) + '</option>' +
        children.map(item => '<option value="' + escapeHtml(item.code) + '" data-code="' + escapeHtml(item.code) + '">' + escapeHtml(path(item)) + '</option>').join('');
    }).join('');
    if (previous && byCode.has(previous)) lineSelect.value = previous;
  }
  refreshCatalog();

  function showMessage(message, className) {
    recommendBox.hidden = false;
    recommendBox.innerHTML = '<div class="' + (className || 'recommend-note') + '">' + escapeHtml(message) + '</div>';
  }
  function explain(query, item) {
    const name = clean(item.name), q = clean(query);
    if (q.includes(name) && name.length >= 2) return '项目名称与品线名称直接匹配。';
    if (item.note) return '结合项目名称与品线配置备注判断：' + item.note.slice(0, 52) + (item.note.length > 52 ? '…' : '');
    if (item.parentName) return '项目名称与“' + item.parentName + '”下的品线名称相关；该品线暂无备注。';
    return '项目名称与品线名称相关；该品线暂无备注。';
  }
  function choose(code) {
    const option = Array.from(lineSelect.options).find(opt => opt.dataset.code === code);
    if (!option) return;
    lineSelect.value = option.value;
    lineSelect.dispatchEvent(new Event('change', {bubbles:true}));
    recommendBox.querySelectorAll('.recommend-option').forEach(el => el.classList.toggle('selected', el.dataset.code === code));
    const note = recommendBox.querySelector('.recommend-note');
    if (note) note.textContent = '已回填归属品线，可继续填写项目等级、项目组和部门。推荐仅供参考，可手动改选。';
  }
  recommendButton.addEventListener('click', function () {
    refreshCatalog();
    const query = nameInput.value.trim();
    if (clean(query).length < 3) { showMessage('请先填写具体产品名称，例如“户外折叠躺椅”或“宠物自动喂食器”。', 'recommend-warning'); nameInput.focus(); return; }
    recommendButton.disabled = true;
    showMessage('正在根据品线名称和备注匹配…', 'recommend-loading');
    setTimeout(function () {
      recommendButton.disabled = false;
      if (nameInput.value.trim() !== query) return;
      const results = rank(query);
      if (!results.length) { showMessage('暂未找到可靠候选。请补充产品用途，或手动选择归属品线。', 'recommend-warning'); return; }
      recommendBox.innerHTML = '<div class="recommend-title">AI 推荐品线 · 原型演示</div>' + results.map((row, index) =>
        '<button type="button" class="recommend-option" data-code="' + escapeHtml(row.item.code) + '">' +
        '<span class="recommend-path">' + (index === 0 ? '推荐：' : '备选：') + escapeHtml(path(row.item)) + '<span class="recommend-code">' + escapeHtml(row.item.code) + '</span></span>' +
        '<span class="recommend-reason">' + escapeHtml(explain(query, row.item)) + '</span></button>'
      ).join('') + '<div class="recommend-note">点击候选项回填。当前为本地匹配演示，尚未接入大模型。</div>';
      recommendBox.querySelectorAll('.recommend-option').forEach(button => button.addEventListener('click', () => choose(button.dataset.code)));
    }, 280);
  });
  nameInput.addEventListener('input', function () { recommendBox.hidden = true; });
  document.querySelector('.create').addEventListener('click', function () { refreshCatalog(); recommendBox.hidden = true; });
})();
