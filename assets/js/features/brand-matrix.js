function matrixEscape(value) {
  return String(value).replace(/[&<>"']/g, function (char) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
  });
}

function matrixShopNames(r, kind) {
  return kind === 'history-au' ? (r.his.au || []) : (r[kind] || []);
}

function shopCell(r, kind) {
  var names = matrixShopNames(r, kind);
  if (!names.length) return '<span class="no">无</span>';
  if (names.length <= 2) return tags(names, 'on');
  return '<div class="matrix-shop-cell"><span class="matrix-shop-preview">'
    + names.slice(0, 2).map(matrixEscape).join('、') + '</span>'
    + '<button type="button" class="matrix-shop-open" data-shop-index="' + rows.indexOf(r) + '" data-shop-kind="' + kind + '">共 ' + names.length + ' 家 · 查看全部</button></div>';
}

function cell(gid, idx, r, rep) {
  if (gid === 'b') {
    switch (idx) {
      case 0: return r.type;
      case 1:
        return '<span class="brand-name">' + r.brand + '</span>';
      case 2: return r.region;
      case 3: return r.lic || '';
      case 4: return r.dept || '';
      case 5: return r.cat || '';
      case 6: return r.comp || '';
      case 7: return r.tel || '';
      case 8: return r.status || '';
      case 9: return r.regTime || '';
      case 10: return r.regNo || '';
      case 11: return r.valid || '';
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
    if (r.used === null) return dash;
    if (!r.used) {
      if (idx === 0) return '<span class="no">否</span>';
      if (idx === 4) return dash;
      return '<span class="no">未使用</span>';
    }
    switch (idx) {
      case 0: return '<span class="yes">是</span>';
      case 1: return top3(r.cur.cat);
      case 2: return top3(r.cur.dept);
      case 3: return top3(r.cur.plat);
      case 4: return tags(r.cur.stop, 'warn');
    }
  }
  if (gid === 'h') {
    if (!r.his || !Object.keys(r.his).length) return dash;
    switch (idx) {
      case 0: return top3(r.his.cat);
      case 1: return top3(r.his.dept);
      case 2: return top3(r.his.plat);
      case 3: return tags(r.his.ba, 'off');
      case 4: return shopCell(r, 'history-au');
      case 5: return tags(r.his.rba, 'warn');
      case 6: return tags(r.his.rau, 'warn');
      case 7: return tags(r.his.closed, 'warn');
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
var matrixPageSize = 10;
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
var matrixSortKeys = { 'b-0': 'type', 'b-1': 'brand', 'b-2': 'region', 'p-2': 'g12', 'p-3': 'lv' };

function sortedMatrixRows(list) {
  if (!matrixSort.key) return list.slice();
  return list.slice().sort(function (a, b) {
    var left = a[matrixSort.key];
    var right = b[matrixSort.key];
    var result;
    if (matrixSort.key === 'g12') result = (left === null ? -1 : Number(String(left).replace(/,/g, ''))) - (right === null ? -1 : Number(String(right).replace(/,/g, '')));
    else if (matrixSort.key === 'type') {
      var typeOrder = { 'VC品牌': 0, '多渠道品牌': 1, 'Amazon品牌': 2 };
      result = typeOrder[left] - typeOrder[right];
    }
    else if (matrixSort.key === 'lv') {
      var levelOrder = { '公司级': 0, 'BG级': 1, 'BU级': 2, '通用级': 3 };
      result = levelOrder[left] - levelOrder[right];
    } else result = String(left).localeCompare(String(right), 'zh-CN', { numeric: true });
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
    return (!value('matrixBrand') || r.brand.toLowerCase().includes(value('matrixBrand').toLowerCase()))
      && (!value('matrixRegion') || r.region === value('matrixRegion'))
      && (!value('matrixType') || r.type === value('matrixType'))
      && (!value('matrixLevel') || r.lv === value('matrixLevel'))
      && (!value('matrixDepartment') || r.dept === value('matrixDepartment'))
      && (!value('matrixUsed') || r.used === (value('matrixUsed') === '是'))
      && (min === '' || (r.g12 !== null && gmv >= Number(min))) && (max === '' || (r.g12 !== null && gmv <= Number(max)));
  });
}

function build() {
  var visibleGroups = groups.map(function (g) {
    return { id: g.id, name: g.name, cls: g.cls, cols: g.cols.map(function (c, i) { return { col: c, index: i }; }).filter(function (entry) { return matrixVisible.has(g.id + '-' + entry.index); }) };
  }).filter(function (g) { return g.cols.length; });
  let h = '<thead>';
  h += '<tr class="c">';
  visibleGroups.forEach(function (g) {
    g.cols.forEach(function (entry) {
      var c = entry.col;
      var cls = [g.cls];
      if (c.sticky) cls.push('sticky', 'sticky-' + c.sticky);
      var hint = c.hint ? '<span class="hint">' + c.hint + '</span>' : '';
      var sortKey = matrixSortKeys[g.id + '-' + entry.index];
      var sortActive = sortKey && matrixSort.key === sortKey;
      var heading = sortKey
        ? '<button class="matrix-sort" type="button" data-sort="' + sortKey + '" aria-label="按' + c.t + '排序">' + c.t + '<span class="sort-icon">' + (sortActive ? (matrixSort.direction === 'asc' ? '↑' : '↓') : '↕') + '</span></button>'
        : c.t;
      var stickyLeft = c.sticky === 'second' && matrixVisible.has('b-0') ? '120px' : '0px';
      h += '<th class="' + cls.join(' ') + '" data-group="' + g.id + '"' + (sortKey ? ' aria-sort="' + (sortActive ? (matrixSort.direction === 'asc' ? 'ascending' : 'descending') : 'none') + '"' : '') + ' style="min-width:' + c.w + 'px;width:' + c.w + 'px;padding:4px 10px;--sticky-left:' + stickyLeft + '">'
        + heading + hint + '</th>';
    });
  });
  h += '</tr></thead><tbody>';

  var pageCount = Math.max(1, Math.ceil(matrixFiltered.length / matrixPageSize));
  matrixPage = Math.min(matrixPage, pageCount);
  var pageRows = sortedMatrixRows(matrixFiltered).slice((matrixPage - 1) * matrixPageSize, matrixPage * matrixPageSize);
  pageRows.forEach(function (r, ri) {
    var rep = ri > 0 && pageRows[ri - 1].brand === r.brand;
    h += '<tr>';
    visibleGroups.forEach(function (g) {
      g.cols.forEach(function (entry) {
        var c = entry.col;
        var cls = c.sticky ? ' class="sticky sticky-' + c.sticky + '"' : '';
        var stickyStyle = c.sticky ? ' style="--sticky-left:' + (c.sticky === 'second' && matrixVisible.has('b-0') ? '120px' : '0px') + '"' : '';
        h += '<td' + cls + stickyStyle + '>' + cell(g.id, entry.index, r, rep) + '</td>';
      });
    });
    h += '</tr>';
  });
  if (!pageRows.length) h += '<tr><td colspan="' + Math.max(1, visibleGroups.reduce(function (n, g) { return n + g.cols.length; }, 0)) + '" style="text-align:center;padding:36px;color:#909399">没有符合条件的品牌记录</td></tr>';
  h += '</tbody>';
  document.getElementById('tbl').innerHTML = h;
  document.getElementById('matrixCount').textContent = '共 ' + matrixFiltered.length + ' 行（原型数据）';
  document.getElementById('matrixPaginationSummary').textContent = '每页 ' + matrixPageSize + ' 条，共 ' + pageCount + ' 页';
  document.getElementById('matrixPageNumber').textContent = matrixPage + ' / ' + pageCount;
  document.getElementById('matrixPrev').disabled = matrixPage <= 1;
  document.getElementById('matrixNext').disabled = matrixPage >= pageCount;
  document.querySelectorAll('[data-group-target]').forEach(function (button) {
    button.disabled = !document.querySelector('#tbl th[data-group="' + button.dataset.groupTarget + '"]');
  });
}

var matrixDepartment = document.getElementById('matrixDepartment');
var matrixRegion = document.getElementById('matrixRegion');
Array.from(new Set(rows.map(function (row) { return row.region; }).filter(Boolean))).sort(function (a, b) { return a.localeCompare(b, 'zh-CN'); }).forEach(function (name) {
  var option = document.createElement('option'); option.value = name; option.textContent = name; matrixRegion.appendChild(option);
});
Array.from(new Set(rows.map(function (row) { return row.dept; }).filter(Boolean))).sort().forEach(function (name) {
  var option = document.createElement('option'); option.value = name; option.textContent = name; matrixDepartment.appendChild(option);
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
  document.querySelectorAll('.filters input:not(:disabled), .filters select:not(:disabled)').forEach(function (el) { el.value = ''; });
  setMatrixFilterError(''); matrixFiltered = rows.slice(); matrixPage = 1; build();
});
document.getElementById('matrixPrev').addEventListener('click', function () { if (matrixPage > 1) { matrixPage--; build(); } });
document.getElementById('matrixNext').addEventListener('click', function () { matrixPage++; build(); });
document.getElementById('matrixBrand').addEventListener('keydown', function (event) { if (event.key === 'Enter') document.getElementById('matrixSearch').click(); });

document.getElementById('tbl').addEventListener('click', function (event) {
  var button = event.target.closest('[data-sort]');
  if (!button) return;
  var key = button.dataset.sort;
  matrixSort = { key: key, direction: matrixSort.key === key && matrixSort.direction === 'asc' ? 'desc' : 'asc' };
  matrixPage = 1; build();
});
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
columnPanel.innerHTML = '<div class="matrix-column-title"><strong>显示字段</strong><button type="button" id="matrixRestoreColumns">恢复默认</button></div>' + groups.map(function (g) {
  return '<div class="matrix-column-group"><b>' + g.name + '</b>' + g.cols.map(function (c, i) {
    var key = g.id + '-' + i;
    return '<label><input type="checkbox" data-key="' + key + '"' + (matrixVisible.has(key) ? ' checked' : '') + '> ' + c.t + '</label>';
  }).join('') + '</div>';
}).join('');
document.querySelector('.toolbar .right').appendChild(columnPanel);
document.getElementById('matrixColumns').addEventListener('click', function () { columnPanel.hidden = !columnPanel.hidden; });
columnPanel.addEventListener('change', function (event) {
  var key = event.target.dataset.key;
  if (!key) return;
  if (event.target.checked) matrixVisible.add(key);
  else if (matrixVisible.size > 1) matrixVisible.delete(key);
  else event.target.checked = true;
  saveMatrixColumns(); build();
});
document.getElementById('matrixRestoreColumns').addEventListener('click', function () {
  matrixVisible = new Set(matrixColumnKeys);
  columnPanel.querySelectorAll('input[type="checkbox"]').forEach(function (input) { input.checked = true; });
  saveMatrixColumns(); build();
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
  return container.textContent.trim();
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

var matrixShopOverlay = document.getElementById('matrixShopOverlay');
var matrixShopClose = document.getElementById('matrixShopClose');
document.getElementById('tbl').addEventListener('click', function (event) {
  var button = event.target.closest('[data-shop-index]');
  if (!button) return;
  var row = rows[Number(button.dataset.shopIndex)];
  var kind = button.dataset.shopKind;
  var names = matrixShopNames(row, kind);
  var observed = kind === 'au' || kind === 'history-au' ? (row.auObservedCount || 0) : (row.baObservedCount || 0);
  var shopTitle = kind === 'history-au' ? '历史授权店铺' : (kind === 'au' ? '授权店铺' : '备案店铺');
  document.getElementById('matrixShopTitle').textContent = row.brand + ' · ' + row.region + ' · ' + shopTitle;
  document.getElementById('matrixShopDescription').textContent = '原型展示 ' + names.length + ' 家' + (observed ? '，其中截图可见 ' + observed + ' 家，其余为模拟名称。' : '，店铺名称为模拟数据。');
  document.getElementById('matrixShopList').innerHTML = names.map(function (name, index) {
    return '<li><span>' + matrixEscape(name) + '</span><small>' + (index < observed ? '截图可见' : '模拟') + '</small></li>';
  }).join('');
  matrixShopOverlay.hidden = false;
  matrixShopClose.focus();
});
function closeMatrixShop() { matrixShopOverlay.hidden = true; }
matrixShopClose.addEventListener('click', closeMatrixShop);
matrixShopOverlay.addEventListener('click', function (event) { if (event.target === matrixShopOverlay) closeMatrixShop(); });
document.addEventListener('keydown', function (event) { if (event.key === 'Escape' && !matrixShopOverlay.hidden) closeMatrixShop(); });
build();
