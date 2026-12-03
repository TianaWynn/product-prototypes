function matrixEscape(value) {
  return String(value).replace(/[&<>"']/g, function (char) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
  });
}

function matrixOverflowCell(value) {
  var content = Array.isArray(value) ? value.join('、') : String(value || '');
  if (!content) return dash;
  return '<div class="matrix-overflow-cell" tabindex="0" data-full-text="'
    + matrixEscape(content) + '">' + matrixEscape(content) + '</div>';
}

function shopCell(r, kind) {
  return matrixOverflowCell(kind === 'history-au' ? r.his.au : r[kind]);
}

function cell(gid, idx, r, rep) {
  if (gid === 'b') {
    switch (idx) {
      case 0: return r.type;
      case 1:
        return '<span class="brand-name">' + r.brand + '</span>';
      case 2: return r.region;
      case 3: return matrixOverflowCell(r.lic);
      case 4: return r.dept || '';
      case 5: return matrixOverflowCell(r.cat);
      case 6: return r.comp || '';
      case 7: return r.tel || '';
      case 8: return r.status || '';
      case 9: return matrixOverflowCell(r.regTime);
      case 10: return matrixOverflowCell(r.regNo);
      case 11: return matrixOverflowCell(r.valid);
      case 12: return shopCell(r, 'ba');
      case 13: return shopCell(r, 'au');
      case 14: return r.ownership || '';
      case 15: return r.supportCat || '';
      case 16: return r.owner || '';
      case 17: return r.regStatus || '';
      case 18: return r.regMethod || '';
      case 19: return r.applyDept || '';
    }
  }
  if (gid === 'c') {
    if (idx === 4) return matrixOverflowCell(r.stopShops);
    if (r.used === null) return dash;
    if (!r.used) {
      if (idx === 0) return '<span class="no">否</span>';
      return dash;
    }
    switch (idx) {
      case 0: return '<span class="yes">是</span>';
      case 1: return top3(r.cur.cat);
      case 2: return top3(r.cur.dept);
      case 3: return top3(r.cur.plat);
    }
  }
  if (gid === 'h') {
    if (!r.his || !Object.keys(r.his).length) return dash;
    switch (idx) {
      case 0: return top3(r.his.cat);
      case 1: return top3(r.his.dept);
      case 2: return top3(r.his.plat);
      case 3: return matrixOverflowCell(r.his.ba);
      case 4: return shopCell(r, 'history-au');
      case 5: return matrixOverflowCell(r.his.rba);
      case 6: return matrixOverflowCell(r.his.rau);
      case 7: return matrixOverflowCell(r.his.closed);
    }
  }
  if (gid === 'p') {
    switch (idx) {
      case 0: return r.g1 === null ? dash : '<span class="gmv">' + r.g1 + '</span>';
      case 1: return r.g3 === null ? dash : '<span class="gmv">' + r.g3 + '</span>';
      case 2: return r.g12 === null ? dash : '<span class="gmv">' + r.g12 + '</span>';
      case 3: return '<span class="lv ' + r.lv + '">' + r.lv + '</span>';
    }
  }
  return '';
}

var matrixPage = 1;
var matrixPageSize = 20;
var matrixColumnKeys = groups.flatMap(function (g) { return g.cols.map(function (_, i) { return g.id + '-' + i; }); });
var matrixStorageKey = 'brand-matrix-visible-columns-v3';
function loadMatrixColumns() {
  try {
    var saved = JSON.parse(localStorage.getItem(matrixStorageKey));
    if (Array.isArray(saved)) {
      var valid = saved.filter(function (key) { return matrixColumnKeys.includes(key); });
      if (valid.length) return new Set(valid);
    }
  } catch (error) { /* File previews may not allow storage. */ }
  return new Set(matrixColumnKeys);
}
function saveMatrixColumns() {
  try { localStorage.setItem(matrixStorageKey, JSON.stringify(Array.from(matrixVisible))); } catch (error) { /* Keep the current session working. */ }
}
var matrixVisible = loadMatrixColumns();
var matrixFiltered = rows.slice();
var matrixSort = { key: '', direction: 'asc' };
var matrixSortKeys = { 'c-1': 'cur.cat', 'c-2': 'cur.dept', 'c-3': 'cur.plat', 'h-0': 'his.cat', 'h-1': 'his.dept', 'h-2': 'his.plat', 'p-0': 'g1', 'p-1': 'g3', 'p-2': 'g12' };
var matrixWidthStorageKey = 'brand-matrix-column-widths-v2';
function loadMatrixWidths() {
  try {
    var saved = JSON.parse(localStorage.getItem(matrixWidthStorageKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch (error) { /* Keep resizing available for the current session. */ }
  return {};
}
var matrixWidths = loadMatrixWidths();
function matrixColumnWidth(key, defaultWidth) {
  var saved = Number(matrixWidths[key]);
  return Number.isFinite(saved) && saved >= 72 && saved <= 800 ? Math.round(saved) : defaultWidth;
}
function saveMatrixWidths() {
  try { localStorage.setItem(matrixWidthStorageKey, JSON.stringify(matrixWidths)); } catch (error) { /* Keep current widths. */ }
}
var matrixRowHeightStorageKey = 'brand-matrix-row-heights-v1';
function loadMatrixRowHeights() {
  try {
    var saved = JSON.parse(localStorage.getItem(matrixRowHeightStorageKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch (error) { /* Keep resizing available for the current session. */ }
  return {};
}
var matrixRowHeights = loadMatrixRowHeights();
function matrixRowKey(row) { return JSON.stringify([row.brand, row.region]); }
function matrixSavedRowHeight(key) {
  var height = Number(matrixRowHeights[key]);
  return Number.isFinite(height) && height >= 120 && height <= 420 ? Math.round(height) : null;
}
function saveMatrixRowHeights() {
  try { localStorage.setItem(matrixRowHeightStorageKey, JSON.stringify(matrixRowHeights)); } catch (error) { /* Keep current heights. */ }
}
function applyMatrixRowHeight(row, height) {
  row.style.height = height + 'px';
  row.style.setProperty('--matrix-line-clamp', String(Math.max(3, Math.floor((height - 20) / 21))));
}

function sortedMatrixRows(list) {
  if (!matrixSort.key) return list.slice();
  return list.slice().sort(function (a, b) {
    var getValue = function (row) {
      if (matrixSort.key.indexOf('.') === -1) return row[matrixSort.key];
      var parts = matrixSort.key.split('.');
      var items = row[parts[0]] && row[parts[0]][parts[1]];
      if (!items || !items.length) return null;
      return Math.max.apply(null, items.map(function (item) { return Number(String(item.v).replace(/,/g, '')); }));
    };
    var left = getValue(a);
    var right = getValue(b);
    var result;
    // 品类、部门、平台取该行最高销售额；缺失值始终排在有值记录之后。
    if (left === null || left === '') return right === null || right === '' ? 0 : 1;
    if (right === null || right === '') return -1;
    result = Number(String(left).replace(/,/g, '')) - Number(String(right).replace(/,/g, ''));
    return matrixSort.direction === 'asc' ? result : -result;
  });
}

function setMatrixFilterError(message) {
  var error = document.getElementById('matrixFilterError');
  error.textContent = message || '';
  error.hidden = !message;
  ['matrixGmvMin', 'matrixGmvMax'].forEach(function (id) { document.getElementById(id).setAttribute('aria-invalid', message ? 'true' : 'false'); });
}

function getMatrixFilters() {
  var value = function (id) { return document.getElementById(id).value.trim(); };
  var min = value('matrixGmvMin');
  var max = value('matrixGmvMax');
  return rows.filter(function (r) {
    var gmv = Number(String(r.g12).replace(/,/g, ''));
    var currentCategories = r.cur && Array.isArray(r.cur.cat) ? r.cur.cat.map(function (item) { return item.n; }) : [];
    var historyCategories = r.his && Array.isArray(r.his.cat) ? r.his.cat.map(function (item) { return item.n; }) : [];
    return (!value('matrixBrand') || r.brand.toLowerCase().includes(value('matrixBrand').toLowerCase()))
      && (!value('matrixRegion') || r.region === value('matrixRegion'))
      && (!value('matrixType') || r.type === value('matrixType'))
      && (!value('matrixLevel') || r.lv === value('matrixLevel'))
      && (!value('matrixDepartment') || r.dept === value('matrixDepartment'))
      && (!value('matrixAuthorizedCategory') || String(r.cat || '').split('、').some(function (name) { return name.trim() === value('matrixAuthorizedCategory'); }))
      && (!value('matrixCurrentCategory') || currentCategories.includes(value('matrixCurrentCategory')))
      && (!value('matrixHistoryCategory') || historyCategories.includes(value('matrixHistoryCategory')))
      && (min === '' || (r.g12 !== null && gmv >= Number(min))) && (max === '' || (r.g12 !== null && gmv <= Number(max)));
  });
}

function build() {
  if (matrixOverflowTooltip) hideMatrixOverflowTooltip();
  if (matrixHeaderHelpTooltip) hideMatrixHeaderHelpTooltip();
  var visibleGroups = groups.map(function (g) {
    return { id: g.id, name: g.name, cls: g.cls, cols: g.cols.map(function (c, i) { return { col: c, index: i }; }).filter(function (entry) { return matrixVisible.has(g.id + '-' + entry.index); }) };
  }).filter(function (g) { return g.cols.length; });
  var visibleColumns = visibleGroups.flatMap(function (g) {
    return g.cols.map(function (entry) { return { key: g.id + '-' + entry.index, width: matrixColumnWidth(g.id + '-' + entry.index, entry.col.w) }; });
  });
  var tableWidth = visibleColumns.reduce(function (total, entry) { return total + entry.width; }, 0);
  let h = '<colgroup>' + visibleColumns.map(function (entry) {
    return '<col data-col-key="' + entry.key + '" style="width:' + entry.width + 'px">';
  }).join('') + '</colgroup><thead>';
  h += '<tr class="c">';
  visibleGroups.forEach(function (g) {
    g.cols.forEach(function (entry) {
      var c = entry.col;
      var columnKey = g.id + '-' + entry.index;
      var width = matrixColumnWidth(columnKey, c.w);
      var cls = [g.cls];
      if (c.sticky) cls.push('sticky', 'sticky-' + c.sticky);
      var sortKey = matrixSortKeys[columnKey];
      var sortActive = sortKey && matrixSort.key === sortKey;
      var heading = sortKey
        ? '<button class="matrix-sort" type="button" data-sort="' + sortKey + '" aria-label="按' + c.t + (sortKey.indexOf('.') !== -1 ? '最高销售额' : '金额') + '排序">' + c.t + '<span class="sort-icon' + (sortActive ? ' sort-' + matrixSort.direction : '') + '" aria-hidden="true"><i class="sort-up"></i><i class="sort-down"></i></span></button>'
        : c.t;
      if (c.hint) heading = '<span class="matrix-heading"><button class="matrix-header-help" type="button" data-help="' + matrixEscape(c.hint) + '" aria-label="' + matrixEscape(c.t) + '说明">?</button>' + heading + '</span>';
      var stickyLeft = c.sticky === 'second' && matrixVisible.has('b-0') ? matrixColumnWidth('b-0', groups[0].cols[0].w) + 'px' : '0px';
      h += '<th class="' + cls.join(' ') + '" data-group="' + g.id + '" data-col-key="' + columnKey + '"' + (sortKey ? ' aria-sort="' + (sortActive ? (matrixSort.direction === 'asc' ? 'ascending' : 'descending') : 'none') + '"' : '') + ' style="min-width:' + width + 'px;width:' + width + 'px;padding:4px 10px;--sticky-left:' + stickyLeft + '">'
        + heading + '<span class="matrix-resize-handle" data-resize-key="' + columnKey + '"></span></th>';
    });
  });
  h += '</tr></thead><tbody>';

  var pageCount = Math.max(1, Math.ceil(matrixFiltered.length / matrixPageSize));
  matrixPage = Math.min(matrixPage, pageCount);
  var pageRows = sortedMatrixRows(matrixFiltered).slice((matrixPage - 1) * matrixPageSize, matrixPage * matrixPageSize);
  pageRows.forEach(function (r, ri) {
    var rep = ri > 0 && pageRows[ri - 1].brand === r.brand;
    var rowKey = matrixRowKey(r);
    var savedRowHeight = matrixSavedRowHeight(rowKey);
    h += '<tr data-row-key="' + matrixEscape(rowKey) + '"' + (savedRowHeight ? ' style="height:' + savedRowHeight + 'px;--matrix-line-clamp:' + Math.max(3, Math.floor((savedRowHeight - 20) / 21)) + '"' : '') + '>';
    visibleGroups.forEach(function (g) {
      g.cols.forEach(function (entry) {
        var c = entry.col;
        var cls = c.sticky ? ' class="sticky sticky-' + c.sticky + '"' : '';
        var stickyStyle = c.sticky ? ' style="--sticky-left:' + (c.sticky === 'second' && matrixVisible.has('b-0') ? matrixColumnWidth('b-0', groups[0].cols[0].w) + 'px' : '0px') + '"' : '';
        h += '<td' + cls + stickyStyle + '>' + (cell(g.id, entry.index, r, rep) || dash)
          + '<span class="matrix-row-resize-handle" aria-hidden="true"></span></td>';
      });
    });
    h += '</tr>';
  });
  if (!pageRows.length) h += '<tr><td colspan="' + Math.max(1, visibleGroups.reduce(function (n, g) { return n + g.cols.length; }, 0)) + '" style="text-align:center;padding:36px;color:#909399">没有符合条件的品牌记录</td></tr>';
  h += '</tbody>';
  var table = document.getElementById('tbl');
  table.style.width = tableWidth + 'px';
  table.innerHTML = h;
  document.getElementById('matrixTotal').textContent = '共 ' + matrixFiltered.length + ' 条';
  document.getElementById('matrixPageSize').value = String(matrixPageSize);
  document.getElementById('matrixJump').value = String(matrixPage);
  document.getElementById('matrixJump').max = String(pageCount);
  renderMatrixPageButtons(pageCount);
  document.getElementById('matrixPrev').disabled = matrixPage <= 1;
  document.getElementById('matrixNext').disabled = matrixPage >= pageCount;
  document.querySelectorAll('[data-group-target]').forEach(function (button) {
    button.disabled = !document.querySelector('#tbl th[data-group="' + button.dataset.groupTarget + '"]');
  });
}

var matrixDepartment = document.getElementById('matrixDepartment');
var matrixRegion = document.getElementById('matrixRegion');
registrationRegionOptions.forEach(function (name) {
  var option = document.createElement('option'); option.value = name; option.textContent = name; matrixRegion.appendChild(option);
});
Array.from(new Set(rows.map(function (row) { return row.dept; }).filter(Boolean))).sort().forEach(function (name) {
  var option = document.createElement('option'); option.value = name; option.textContent = name; matrixDepartment.appendChild(option);
});
var matrixAuthorizedCategory = document.getElementById('matrixAuthorizedCategory');
Array.from(new Set(rows.flatMap(function (row) { return String(row.cat || '').split('、').map(function (name) { return name.trim(); }); }).filter(Boolean)))
  .sort(function (left, right) { return left.localeCompare(right, 'zh-CN'); }).forEach(function (name) {
    var option = document.createElement('option'); option.value = name; option.textContent = name; matrixAuthorizedCategory.appendChild(option);
  });
[['matrixCurrentCategory', 'cur'], ['matrixHistoryCategory', 'his']].forEach(function (config) {
  var select = document.getElementById(config[0]);
  Array.from(new Set(rows.flatMap(function (row) {
    return row[config[1]] && Array.isArray(row[config[1]].cat) ? row[config[1]].cat.map(function (item) { return item.n; }) : [];
  }).filter(Boolean))).sort(function (left, right) { return left.localeCompare(right, 'zh-CN'); }).forEach(function (name) {
    var option = document.createElement('option'); option.value = name; option.textContent = name; select.appendChild(option);
  });
});

document.getElementById('matrixSearch').addEventListener('click', function () {
  var min = document.getElementById('matrixGmvMin').value;
  var max = document.getElementById('matrixGmvMax').value;
  if ((min !== '' && Number(min) < 0) || (max !== '' && Number(max) < 0)) {
    setMatrixFilterError('GMV 不能小于 0'); return;
  }
  if (min !== '' && max !== '' && Number(min) > Number(max)) {
    setMatrixFilterError('近一年 GMV 的最小值不能大于最大值'); return;
  }
  setMatrixFilterError('');
  matrixFiltered = getMatrixFilters(); matrixPage = 1; build();
});
document.querySelectorAll('#matrixGmvMin, #matrixGmvMax').forEach(function (input) {
  input.addEventListener('input', function () { setMatrixFilterError(''); });
});
document.getElementById('matrixReset').addEventListener('click', function () {
  document.querySelectorAll('.filters input:not([type="checkbox"]):not([type="radio"]):not(:disabled), .filters select:not(:disabled)').forEach(function (el) { el.value = ''; });
  setMatrixFilterError(''); matrixFiltered = rows.slice(); matrixPage = 1; build();
});
function renderMatrixPageButtons(pageCount) {
  var pages = [];
  for (var number = 1; number <= pageCount; number++) {
    if (pageCount <= 7 || number === 1 || number === pageCount || Math.abs(number - matrixPage) <= 1) pages.push(number);
  }
  var previous = 0;
  document.getElementById('matrixPages').innerHTML = pages.map(function (number) {
    var gap = number - previous > 1 ? '<span class="pager-ellipsis" aria-hidden="true">…</span>' : '';
    previous = number;
    return gap + '<button class="pg pager-number' + (number === matrixPage ? ' active' : '') + '" type="button" data-page="' + number + '" aria-label="第 ' + number + ' 页"' + (number === matrixPage ? ' aria-current="page"' : '') + '>' + number + '</button>';
  }).join('');
}
document.getElementById('matrixPrev').addEventListener('click', function () { if (matrixPage > 1) { matrixPage--; build(); } });
document.getElementById('matrixNext').addEventListener('click', function () { if (matrixPage < Math.ceil(matrixFiltered.length / matrixPageSize)) { matrixPage++; build(); } });
document.getElementById('matrixPages').addEventListener('click', function (event) {
  var button = event.target.closest('[data-page]');
  if (!button) return;
  matrixPage = Number(button.dataset.page);
  build();
});
document.getElementById('matrixPageSize').addEventListener('change', function (event) {
  matrixPageSize = Number(event.target.value);
  matrixPage = 1;
  build();
});
function jumpMatrixPage() {
  var input = document.getElementById('matrixJump');
  var target = Number(input.value);
  var pageCount = Math.max(1, Math.ceil(matrixFiltered.length / matrixPageSize));
  if (!Number.isInteger(target) || target < 1 || target > pageCount) { input.value = String(matrixPage); return; }
  matrixPage = target;
  build();
}
document.getElementById('matrixJump').addEventListener('change', jumpMatrixPage);
document.getElementById('matrixJump').addEventListener('keydown', function (event) { if (event.key === 'Enter') { jumpMatrixPage(); event.target.blur(); } });
document.getElementById('matrixBrand').addEventListener('keydown', function (event) { if (event.key === 'Enter') document.getElementById('matrixSearch').click(); });

document.getElementById('tbl').addEventListener('click', function (event) {
  var button = event.target.closest('[data-sort]');
  if (!button) return;
  var key = button.dataset.sort;
  var firstDirection = key.indexOf('.') !== -1 ? 'desc' : 'asc';
  matrixSort = { key: key, direction: matrixSort.key === key ? (matrixSort.direction === 'asc' ? 'desc' : 'asc') : firstDirection };
  matrixPage = 1; build();
});

var matrixTable = document.getElementById('tbl');

// 拖动表头右边线调整列宽，保存后翻页、筛选仍保持该宽度。
var matrixResize = null;
function updateMatrixColumnWidth(key, width) {
  var col = Array.from(matrixTable.querySelectorAll('col[data-col-key]')).find(function (item) { return item.dataset.colKey === key; });
  var th = Array.from(matrixTable.querySelectorAll('th[data-col-key]')).find(function (item) { return item.dataset.colKey === key; });
  if (!col || !th) return;
  var previous = Number.parseFloat(col.style.width);
  col.style.width = width + 'px';
  th.style.width = width + 'px';
  th.style.minWidth = width + 'px';
  matrixTable.style.width = (Number.parseFloat(matrixTable.style.width) + width - previous) + 'px';
  if (key === 'b-0') matrixTable.querySelectorAll('.sticky-second').forEach(function (item) { item.style.setProperty('--sticky-left', width + 'px'); });
}
matrixTable.addEventListener('pointerdown', function (event) {
  var handle = event.target.closest('.matrix-resize-handle');
  if (!handle || event.button !== 0) return;
  event.preventDefault();
  event.stopPropagation();
  hideMatrixOverflowTooltip();
  var th = handle.closest('th');
  matrixResize = { key: handle.dataset.resizeKey, pointerId: event.pointerId, startX: event.clientX, startWidth: Math.round(th.getBoundingClientRect().width), width: Math.round(th.getBoundingClientRect().width) };
  document.body.classList.add('matrix-resizing');
});
document.addEventListener('pointermove', function (event) {
  if (!matrixResize || event.pointerId !== matrixResize.pointerId) return;
  var width = Math.max(72, Math.min(800, matrixResize.startWidth + event.clientX - matrixResize.startX));
  if (width === matrixResize.width) return;
  matrixResize.width = width;
  updateMatrixColumnWidth(matrixResize.key, width);
});
function finishMatrixResize(event) {
  if (!matrixResize || event.pointerId !== matrixResize.pointerId) return;
  matrixWidths[matrixResize.key] = matrixResize.width;
  saveMatrixWidths();
  matrixResize = null;
  document.body.classList.remove('matrix-resizing');
}
document.addEventListener('pointerup', finishMatrixResize);
document.addEventListener('pointercancel', finishMatrixResize);

// 行底部边框拖动调整单行高度；行身份按品牌和注册地保存，排序及翻页后仍保持。
var matrixRowResize = null;
matrixTable.addEventListener('pointerdown', function (event) {
  var handle = event.target.closest('.matrix-row-resize-handle');
  if (!handle || event.button !== 0) return;
  event.preventDefault();
  event.stopPropagation();
  hideMatrixOverflowTooltip();
  var row = handle.closest('tr');
  matrixRowResize = {
    row: row, key: row.dataset.rowKey, pointerId: event.pointerId,
    startY: event.clientY, startHeight: Math.round(row.getBoundingClientRect().height),
    height: Math.round(row.getBoundingClientRect().height)
  };
  document.body.classList.add('matrix-row-resizing');
});
document.addEventListener('pointermove', function (event) {
  if (!matrixRowResize || event.pointerId !== matrixRowResize.pointerId) return;
  var height = Math.max(120, Math.min(420, matrixRowResize.startHeight + event.clientY - matrixRowResize.startY));
  if (height === matrixRowResize.height) return;
  matrixRowResize.height = height;
  applyMatrixRowHeight(matrixRowResize.row, height);
});
function finishMatrixRowResize(event) {
  if (!matrixRowResize || event.pointerId !== matrixRowResize.pointerId) return;
  matrixRowHeights[matrixRowResize.key] = matrixRowResize.height;
  saveMatrixRowHeights();
  matrixRowResize = null;
  document.body.classList.remove('matrix-row-resizing');
}
document.addEventListener('pointerup', finishMatrixRowResize);
document.addEventListener('pointercancel', finishMatrixRowResize);
document.querySelector('.matrix-group-nav').addEventListener('click', function (event) {
  var button = event.target.closest('[data-group-target]');
  if (!button || button.disabled) return;
  var wrap = document.querySelector('.tablewrap');
  var target = document.querySelector('#tbl th[data-group="' + button.dataset.groupTarget + '"]');
  if (!target) return;
  var frozenWidth = Array.from(document.querySelectorAll('#tbl th.sticky')).reduce(function (width, th) { return width + th.getBoundingClientRect().width; }, 0);
  var left = button.dataset.groupTarget === 'b' ? 0 : wrap.scrollLeft + target.getBoundingClientRect().left - wrap.getBoundingClientRect().left - frozenWidth - 8;
  wrap.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
});

var columnPanel = document.createElement('div');
columnPanel.id = 'matrixColumnPanel'; columnPanel.className = 'matrix-column-panel'; columnPanel.hidden = true;
columnPanel.innerHTML = '<div class="matrix-column-title"><strong>显示字段</strong><div><button type="button" id="matrixRestoreColumns">恢复默认列</button></div></div>' + groups.map(function (g) {
  return '<div class="matrix-column-group"><b>' + g.name + '</b>' + g.cols.map(function (c, i) {
    var key = g.id + '-' + i;
    return '<label><input type="checkbox" data-key="' + key + '"' + (matrixVisible.has(key) ? ' checked' : '') + '> ' + c.t + '</label>';
  }).join('') + '</div>';
}).join('') + '<div class="matrix-column-actions"><button type="button" id="matrixApplyColumns">保存并应用</button></div>';
document.querySelector('.toolbar .right').appendChild(columnPanel);
function syncColumnDraft() {
  columnPanel.querySelectorAll('input[type="checkbox"]').forEach(function (input) { input.checked = matrixVisible.has(input.dataset.key); });
}
document.getElementById('matrixColumns').addEventListener('click', function () {
  if (columnPanel.hidden) syncColumnDraft();
  columnPanel.hidden = !columnPanel.hidden;
});
columnPanel.addEventListener('change', function (event) {
  if (!event.target.dataset.key) return;
  if (!columnPanel.querySelector('input[type="checkbox"]:checked')) event.target.checked = true;
});
document.getElementById('matrixRestoreColumns').addEventListener('click', function () {
  columnPanel.querySelectorAll('input[type="checkbox"]').forEach(function (input) { input.checked = true; });
});
document.getElementById('matrixApplyColumns').addEventListener('click', function () {
  matrixVisible = new Set(Array.from(columnPanel.querySelectorAll('input[type="checkbox"]:checked'), function (input) { return input.dataset.key; }));
  saveMatrixColumns(); build();
  columnPanel.hidden = true;
});

var exportButton = document.getElementById('matrixExport');
var exportMenu = document.getElementById('matrixExportMenu');
function closeExportMenu() { exportMenu.hidden = true; exportButton.setAttribute('aria-expanded', 'false'); }
exportButton.addEventListener('click', function () {
  exportMenu.hidden = !exportMenu.hidden;
  exportButton.setAttribute('aria-expanded', String(!exportMenu.hidden));
});
function matrixCellText(gid, index, row, container) {
  if (gid === 'b' && index === 12) return (row.ba || []).join('、');
  if (gid === 'b' && index === 13) return (row.au || []).join('、');
  if (gid === 'h' && index === 4) return (row.his.au || []).join('、');
  container.innerHTML = cell(gid, index, row, false);
  var topItems = container.querySelectorAll('.top3-item');
  if (topItems.length) return Array.from(topItems).map(function (item) {
    return Array.from(item.querySelectorAll('.top3-line span')).map(function (part) { return part.textContent.trim(); }).join(' / ');
  }).join('；');
  var content = container.textContent.trim();
  return content === '—' ? '' : content;
}
function exportMatrix(mode) {
  var columns = groups.flatMap(function (g) {
    return g.cols.map(function (c, i) { return { group: g.id, index: i, label: c.t, key: g.id + '-' + i }; });
  }).filter(function (column) { return mode === 'all' || matrixVisible.has(column.key); });
  var temp = document.createElement('div');
  var lines = [columns.map(function (c) { return c.label; })].concat(sortedMatrixRows(matrixFiltered).map(function (row) {
    return columns.map(function (c) { return matrixCellText(c.group, c.index, row, temp); });
  }));
  var csv = '\ufeff' + lines.map(function (line) {
    return line.map(function (value) {
      var safe = String(value).replace(/^[=+@]/, "'$&");
      return '"' + safe.replace(/"/g, '""') + '"';
    }).join(',');
  }).join('\r\n');
  var url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  var a = document.createElement('a'); a.href = url; a.download = '品牌矩阵-' + (mode === 'all' ? '全部字段' : '当前显示列') + '.csv'; a.click();
  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
}
exportMenu.addEventListener('click', function (event) {
  var button = event.target.closest('[data-export-mode]');
  if (!button) return;
  exportMatrix(button.dataset.exportMode); closeExportMenu();
});
document.addEventListener('click', function (event) {
  if (!event.target.closest('.export-wrap')) closeExportMenu();
  if (!event.target.closest('.toolbar .right')) columnPanel.hidden = true;
});

var matrixOverflowTooltip = document.createElement('div');
matrixOverflowTooltip.className = 'matrix-overflow-tooltip';
matrixOverflowTooltip.setAttribute('role', 'tooltip');
matrixOverflowTooltip.hidden = true;
document.body.appendChild(matrixOverflowTooltip);
var matrixOverflowTrigger = null;
function hideMatrixOverflowTooltip() {
  if (matrixOverflowTrigger) matrixOverflowTrigger.removeAttribute('aria-describedby');
  matrixOverflowTrigger = null;
  matrixOverflowTooltip.hidden = true;
}
function positionMatrixOverflowTooltip() {
  if (!matrixOverflowTrigger || !matrixOverflowTrigger.isConnected) { hideMatrixOverflowTooltip(); return; }
  var rect = matrixOverflowTrigger.getBoundingClientRect();
  var width = matrixOverflowTooltip.offsetWidth;
  var height = matrixOverflowTooltip.offsetHeight;
  matrixOverflowTooltip.style.left = Math.max(8, Math.min(window.innerWidth - width - 8, rect.left)) + 'px';
  matrixOverflowTooltip.style.top = (rect.bottom + height + 10 <= window.innerHeight ? rect.bottom + 6 : Math.max(8, rect.top - height - 6)) + 'px';
}
function showMatrixOverflowTooltip(trigger) {
  if (!trigger || trigger.scrollHeight <= trigger.clientHeight + 1) { hideMatrixOverflowTooltip(); return; }
  if (matrixOverflowTrigger === trigger && !matrixOverflowTooltip.hidden) return;
  if (matrixOverflowTrigger) matrixOverflowTrigger.removeAttribute('aria-describedby');
  matrixOverflowTrigger = trigger;
  matrixOverflowTooltip.textContent = trigger.dataset.fullText;
  matrixOverflowTooltip.hidden = false;
  trigger.setAttribute('aria-describedby', 'matrixOverflowTooltip');
  positionMatrixOverflowTooltip();
}
matrixOverflowTooltip.id = 'matrixOverflowTooltip';
matrixTable.addEventListener('pointerover', function (event) {
  var trigger = event.target.closest('.matrix-overflow-cell');
  if (trigger) showMatrixOverflowTooltip(trigger);
});
matrixTable.addEventListener('pointerout', function (event) {
  if (matrixOverflowTrigger && matrixOverflowTrigger.contains(event.target) && !matrixOverflowTrigger.contains(event.relatedTarget)) hideMatrixOverflowTooltip();
});
matrixTable.addEventListener('focusin', function (event) {
  var trigger = event.target.closest('.matrix-overflow-cell');
  if (trigger) showMatrixOverflowTooltip(trigger);
});
matrixTable.addEventListener('focusout', function (event) {
  if (matrixOverflowTrigger && matrixOverflowTrigger.contains(event.target)) hideMatrixOverflowTooltip();
});
document.addEventListener('scroll', function () { if (!matrixOverflowTooltip.hidden) hideMatrixOverflowTooltip(); }, true);
window.addEventListener('resize', function () { if (!matrixOverflowTooltip.hidden) hideMatrixOverflowTooltip(); });
document.addEventListener('keydown', function (event) { if (event.key === 'Escape') hideMatrixOverflowTooltip(); });
var matrixHeaderHelpTooltip = document.createElement('div');
matrixHeaderHelpTooltip.id = 'matrixHeaderHelpTooltip';
matrixHeaderHelpTooltip.className = 'matrix-header-tooltip';
matrixHeaderHelpTooltip.setAttribute('role', 'tooltip');
matrixHeaderHelpTooltip.hidden = true;
document.body.appendChild(matrixHeaderHelpTooltip);
var matrixHeaderHelpTrigger = null;
function hideMatrixHeaderHelpTooltip() {
  if (matrixHeaderHelpTrigger) matrixHeaderHelpTrigger.removeAttribute('aria-describedby');
  matrixHeaderHelpTrigger = null;
  matrixHeaderHelpTooltip.hidden = true;
}
function showMatrixHeaderHelpTooltip(trigger) {
  if (matrixHeaderHelpTrigger === trigger && !matrixHeaderHelpTooltip.hidden) return;
  hideMatrixHeaderHelpTooltip();
  matrixHeaderHelpTrigger = trigger;
  matrixHeaderHelpTooltip.textContent = trigger.dataset.help;
  matrixHeaderHelpTooltip.hidden = false;
  trigger.setAttribute('aria-describedby', 'matrixHeaderHelpTooltip');
  var rect = trigger.getBoundingClientRect();
  var width = matrixHeaderHelpTooltip.offsetWidth;
  var height = matrixHeaderHelpTooltip.offsetHeight;
  matrixHeaderHelpTooltip.style.left = Math.max(8, Math.min(window.innerWidth - width - 8, rect.left)) + 'px';
  matrixHeaderHelpTooltip.style.top = (rect.bottom + height + 8 <= window.innerHeight ? rect.bottom + 5 : Math.max(8, rect.top - height - 5)) + 'px';
}
matrixTable.addEventListener('pointerover', function (event) {
  var trigger = event.target.closest('.matrix-header-help');
  if (trigger) showMatrixHeaderHelpTooltip(trigger);
});
matrixTable.addEventListener('pointerout', function (event) {
  if (matrixHeaderHelpTrigger && matrixHeaderHelpTrigger.contains(event.target) && !matrixHeaderHelpTrigger.contains(event.relatedTarget)) hideMatrixHeaderHelpTooltip();
});
matrixTable.addEventListener('focusin', function (event) {
  var trigger = event.target.closest('.matrix-header-help');
  if (trigger) showMatrixHeaderHelpTooltip(trigger);
});
matrixTable.addEventListener('focusout', function (event) {
  if (matrixHeaderHelpTrigger && matrixHeaderHelpTrigger.contains(event.target)) hideMatrixHeaderHelpTooltip();
});
document.addEventListener('scroll', hideMatrixHeaderHelpTooltip, true);
window.addEventListener('resize', hideMatrixHeaderHelpTooltip);
document.addEventListener('keydown', function (event) { if (event.key === 'Escape') hideMatrixHeaderHelpTooltip(); });
build();
