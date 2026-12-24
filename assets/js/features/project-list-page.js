/* features/project-list-page.js — 立项管理项目记录列表（预立项阶段 / 立项阶段）共用渲染逻辑。
   页面在加载本文件前定义 window.PROJECT_PAGE：
   { stage:'pre'|'init', rows:[...], statuses:[...], infoTip:{状态:说明}, extraAction:{状态:{label,title,text,okText,toast,apply(row)}} }
   行对象：{ code, grade, name, type, dev, dept, ops, group, date, brand, line, status } */
(function () {
  var cfg = window.PROJECT_PAGE;
  if (!cfg || !Array.isArray(cfg.rows)) return;
  var state = { page: 1, pageSize: 20 };
  var editingCode = '';

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function unique(arr) {
    var out = [];
    arr.forEach(function (v) { if (v && out.indexOf(v) === -1) out.push(v); });
    return out;
  }

  /* ---------- 轻提示 ---------- */
  var toastEl = null, toastTimer = 0;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'pl-toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2400);
  }

  /* ---------- 筛选下拉 ---------- */
  function syncPlaceholder(el) {
    if (el && el.tagName === 'SELECT') el.classList.toggle('placeholder', !el.value);
  }
  function fillSelect(el, values, placeholder, current) {
    if (!el) return;
    el.innerHTML = '<option value="">' + esc(placeholder) + '</option>' + values.map(function (v) {
      return '<option value="' + esc(v) + '">' + esc(v) + '</option>';
    }).join('');
    if (current && values.indexOf(current) !== -1) el.value = current;
    syncPlaceholder(el);
  }
  function refreshFilters() {
    var keep = { dev: $('dev') ? $('dev').value : '', status: $('status') ? $('status').value : '', type: $('type') ? $('type').value : '', line: $('line') ? $('line').value : '' };
    fillSelect($('dev'), unique(cfg.rows.map(function (r) { return r.dev; })), '开发', keep.dev);
    fillSelect($('status'), cfg.statuses || unique(cfg.rows.map(function (r) { return r.status; })), '请选择', keep.status);
    fillSelect($('type'), unique(cfg.rows.map(function (r) { return r.type; })), '请选择', keep.type);
    fillSelect($('line'), unique(cfg.rows.map(function (r) { return r.line; })), '请选择', keep.line);
  }

  /* ---------- 渲染 ---------- */
  function filtered() {
    var q = ($('keyword') ? $('keyword').value : '').trim().toLowerCase();
    var d = $('dev') ? $('dev').value : '';
    var st = $('status') ? $('status').value : '';
    var t = $('type') ? $('type').value : '';
    var l = $('line') ? $('line').value : '';
    return cfg.rows.filter(function (r) {
      var hit = !q || (r.code + ' ' + r.name + ' ' + (r.group || '') + ' ' + (r.brand || '')).toLowerCase().indexOf(q) !== -1;
      return hit && (!d || r.dev === d) && (!st || r.status === st) && (!t || r.type === t) && (!l || r.line === l);
    });
  }

  function statusCell(r) {
    var tip = cfg.infoTip && cfg.infoTip[r.status];
    return '<span>' + esc(r.status) + '</span>' + (tip ? '<span class="info-dot" title="' + esc(tip) + '" aria-label="' + esc(tip) + '">i</span>' : '');
  }

  function render() {
    var list = filtered();
    var totalPages = Math.max(1, Math.ceil(list.length / state.pageSize));
    state.page = Math.min(Math.max(1, state.page), totalPages);
    var rows = list.slice((state.page - 1) * state.pageSize, state.page * state.pageSize);
    $('rows').innerHTML = rows.map(function (r) {
      var extra = cfg.extraAction && cfg.extraAction[r.status];
      return '<tr>' +
        '<td><span class="code-main">' + esc(r.code) + '</span><span class="code-grade">' + esc(r.grade) + '</span></td>' +
        '<td><span class="cell-ellipsis" title="' + esc(r.name) + '">' + esc(r.name) + '</span></td>' +
        '<td>' + esc(r.type) + '</td>' +
        '<td>' + esc(r.dev) + '</td>' +
        '<td>' + esc(r.dept) + '</td>' +
        '<td><span class="cell-ellipsis" title="' + esc(r.ops || '') + '">' + esc(r.ops || '') + '</span></td>' +
        '<td>' + esc(r.group) + '</td>' +
        '<td>' + esc(r.date) + '</td>' +
        '<td>' + esc(r.brand || '') + '</td>' +
        '<td>' + esc(r.line) + '</td>' +
        '<td class="status-cell">' + statusCell(r) + '</td>' +
        '<td><div class="actions">' +
          '<button type="button" class="btn-teal" onclick="PL.detail(\'' + esc(r.code) + '\')">详情</button>' +
          '<button type="button" class="btn-teal" onclick="PL.edit(\'' + esc(r.code) + '\')">编辑</button>' +
          (extra ? '<button type="button" class="btn-teal btn-apply" onclick="PL.extra(\'' + esc(r.code) + '\')">' + esc(extra.label) + '</button>' : '') +
        '</div></td></tr>';
    }).join('') || '<tr><td colspan="12"><div class="pl-empty">暂无符合条件的项目</div></td></tr>';
    renderPager(list.length, totalPages);
  }

  function renderPager(total, totalPages) {
    var p = state.page;
    var nums = [];
    if (totalPages <= 7) {
      for (var i = 1; i <= totalPages; i++) nums.push(i);
    } else if (p <= 4) {
      nums = [1, 2, 3, 4, 5, 6, '…', totalPages];
    } else if (p >= totalPages - 3) {
      nums = [1, '…', totalPages - 5, totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    } else {
      nums = [1, '…', p - 1, p, p + 1, '…', totalPages];
    }
    $('pages').innerHTML =
      '<span>前往</span><input class="page-jump" type="text" inputmode="numeric" value="' + p + '" aria-label="跳转页码" onkeydown="if(event.key===\'Enter\'){PL.jump(this.value)}"><span>页</span>' +
      '<button type="button" class="page-arrow" ' + (p <= 1 ? 'disabled' : '') + ' onclick="PL.go(' + (p - 1) + ')" aria-label="上一页">‹</button>' +
      nums.map(function (n) {
        return n === '…' ? '<span class="page-gap">…</span>' : '<button type="button" class="page-num' + (n === p ? ' current' : '') + '" onclick="PL.go(' + n + ')">' + n + '</button>';
      }).join('') +
      '<button type="button" class="page-arrow" ' + (p >= totalPages ? 'disabled' : '') + ' onclick="PL.go(' + (p + 1) + ')" aria-label="下一页">›</button>' +
      '<select class="page-size" aria-label="每页条数" onchange="PL.size(this.value)">' + [20, 50, 100].map(function (n) {
        return '<option value="' + n + '"' + (n === state.pageSize ? ' selected' : '') + '>' + n + '条/页</option>';
      }).join('') + '</select>' +
      '<span class="page-total">共 ' + total + ' 条</span>';
  }

  /* ---------- 弹窗 ---------- */
  function closeShade(el) { if (el) el.classList.remove('open'); }

  function ensureEditDialog() {
    if ($('plEditShade')) return;
    var wrap = document.createElement('div');
    wrap.className = 'pl-shade';
    wrap.id = 'plEditShade';
    wrap.innerHTML =
      '<div class="pl-dialog" role="dialog" aria-modal="true" aria-labelledby="plEditTitle">' +
        '<div class="pl-dialog-head"><h2 id="plEditTitle">编辑项目</h2><button type="button" class="pl-dialog-close" aria-label="关闭">×</button></div>' +
        '<form id="plEditForm" novalidate>' +
          '<div class="pl-field"><label><span class="pl-req">*</span>项目名称</label><input id="plEditName" maxlength="60"></div>' +
          '<div class="pl-field"><label><span class="pl-req">*</span>归属品线</label><select id="plEditLine"></select></div>' +
          '<div class="pl-field"><label><span class="pl-req">*</span>项目等级</label><select id="plEditGrade"></select></div>' +
          '<div class="pl-field"><label><span class="pl-req">*</span>项目组</label><input id="plEditGroup" maxlength="20"></div>' +
          '<div class="pl-field"><label><span class="pl-req">*</span>项目部门</label><input id="plEditDept" maxlength="30"></div>' +
          '<div class="pl-field"><label>品牌</label><select id="plEditBrand"></select></div>' +
          '<div class="pl-dialog-actions"><button type="button" class="pl-btn" data-close>取消</button><button type="submit" class="pl-btn primary">保存</button></div>' +
        '</form>' +
      '</div>';
    document.body.appendChild(wrap);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) closeShade(wrap); });
    wrap.querySelector('.pl-dialog-close').addEventListener('click', function () { closeShade(wrap); });
    wrap.querySelector('[data-close]').addEventListener('click', function () { closeShade(wrap); });
    $('plEditForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var row = cfg.rows.filter(function (x) { return x.code === editingCode; })[0];
      if (!row) return;
      var name = $('plEditName').value.trim();
      var group = $('plEditGroup').value.trim();
      var dept = $('plEditDept').value.trim();
      var line = $('plEditLine').value;
      if (!name || !line || !group || !dept) {
        toast('请完整填写带 * 的必填项');
        return;
      }
      row.name = name;
      row.line = line;
      row.grade = $('plEditGrade').value;
      row.group = group;
      row.dept = dept;
      row.brand = $('plEditBrand').value;
      closeShade(wrap);
      render();
      toast('项目信息已保存');
    });
  }

  function ensureConfirm() {
    if ($('plConfirmShade')) return;
    var wrap = document.createElement('div');
    wrap.className = 'pl-shade';
    wrap.id = 'plConfirmShade';
    wrap.innerHTML =
      '<div class="pl-dialog" role="dialog" aria-modal="true" aria-labelledby="plConfirmTitle" style="width:440px">' +
        '<div class="pl-dialog-head"><h2 id="plConfirmTitle"></h2><button type="button" class="pl-dialog-close" aria-label="关闭">×</button></div>' +
        '<p class="pl-confirm-text" id="plConfirmText"></p>' +
        '<div class="pl-dialog-actions"><button type="button" class="pl-btn" data-close>取消</button><button type="button" class="pl-btn primary" id="plConfirmOk">确认</button></div>' +
      '</div>';
    document.body.appendChild(wrap);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) closeShade(wrap); });
    wrap.querySelector('.pl-dialog-close').addEventListener('click', function () { closeShade(wrap); });
    wrap.querySelector('[data-close]').addEventListener('click', function () { closeShade(wrap); });
  }

  var confirmHandler = null;
  function openConfirm(title, text, okText, onOk) {
    ensureConfirm();
    $('plConfirmTitle').textContent = title;
    $('plConfirmText').textContent = text;
    $('plConfirmOk').textContent = okText || '确认';
    confirmHandler = onOk;
    $('plConfirmShade').classList.add('open');
  }
  function bindConfirmOk() {
    ensureConfirm();
    $('plConfirmOk').addEventListener('click', function () {
      var fn = confirmHandler;
      confirmHandler = null;
      closeShade($('plConfirmShade'));
      if (typeof fn === 'function') fn();
    });
  }

  /* ---------- 对外操作 ---------- */
  window.PL = {
    go: function (n) { state.page = n; render(); },
    jump: function (v) { var n = parseInt(v, 10); if (!isNaN(n)) { state.page = n; render(); } },
    size: function (v) { state.pageSize = Number(v) || 20; state.page = 1; render(); },
    search: function () { state.page = 1; render(); },
    refresh: function () { refreshFilters(); render(); },
    toast: toast,
    detail: function (code) {
      var row = cfg.rows.filter(function (x) { return x.code === code; })[0];
      if (!row) return;
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'open-project-detail', project: row, stage: cfg.stage }, '*');
      } else {
        location.href = '../index.html?start=projectDetail&stage=' + cfg.stage + '&code=' + encodeURIComponent(code);
      }
    },
    edit: function (code) {
      var row = cfg.rows.filter(function (x) { return x.code === code; })[0];
      if (!row) return;
      ensureEditDialog();
      editingCode = code;
      var grades = cfg.grades || unique(cfg.rows.map(function (r) { return r.grade; }));
      var brands = unique(cfg.rows.map(function (r) { return r.brand; }));
      fillSelect($('plEditLine'), unique(cfg.rows.map(function (r) { return r.line; })), '请选择', row.line);
      fillSelect($('plEditGrade'), grades, '请选择', row.grade);
      fillSelect($('plEditBrand'), brands, '无', row.brand || '');
      $('plEditName').value = row.name;
      $('plEditGroup').value = row.group;
      $('plEditDept').value = row.dept;
      $('plEditShade').classList.add('open');
      $('plEditName').focus();
    },
    extra: function (code) {
      var row = cfg.rows.filter(function (x) { return x.code === code; })[0];
      if (!row) return;
      var act = cfg.extraAction && cfg.extraAction[row.status];
      if (!act) return;
      openConfirm(act.title || act.label, act.text || '', act.okText || '确认', function () {
        act.apply(row);
        render();
        toast(act.toast || '操作成功');
      });
    }
  };

  /* ---------- 初始化 ---------- */
  refreshFilters();
  bindConfirmOk();
  ['dev', 'status', 'type', 'line'].forEach(function (id) {
    var el = $(id);
    if (el) el.addEventListener('change', function () { syncPlaceholder(el); });
  });
  var kw = $('keyword');
  if (kw) kw.addEventListener('keydown', function (e) { if (e.key === 'Enter') window.PL.search(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeShade($('plEditShade'));
      closeShade($('plConfirmShade'));
    }
  });
  render();
})();
