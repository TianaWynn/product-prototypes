/* main.js — 启动引导（唯一入口逻辑）。
   注册顶层视图并启动路由。业务模块通过 index.html 中的 <script> 按依赖顺序加载。 */
(function () {
  var router = window.App && window.App.router;
  if (!router) { console.error('[main] router 未加载'); return; }
  var shareMode = new URLSearchParams(location.search).get('category-review-only') === '1';
  // start=category-review：完整外壳，仅放行品类审核相关的三个视图
  var lockedMode = new URLSearchParams(location.search).get('start') === 'category-review';
  var lockedViews = ['categoryReview', 'product', 'project', 'spuEdit'];
  // start=spu-edit：只展示编辑SPU页，其余模块不可进入
  var spuOnlyMode = new URLSearchParams(location.search).get('start') === 'spu-edit';

  router.register('project', document.getElementById('projectView'));
  router.register('product', document.getElementById('productView'));
  router.register('spuEdit', document.getElementById('spuEditView'));
  router.register('registration', document.getElementById('registrationView'));
  router.register('productModule', document.getElementById('productModuleView'));
  router.register('brandMatrix', document.getElementById('brandMatrixView'));
  router.register('categoryReview', document.getElementById('categoryReviewView'));
  router.register('preProject', document.getElementById('preProjectView'));
  router.register('projectInit', document.getElementById('projectInitView'));
  router.register('projectStage', document.getElementById('projectStageView'));
  router.register('approval', document.getElementById('approvalView'));
  router.register('productLine', document.getElementById('productLineView'));
  router.register('categoryConfig', document.getElementById('categoryConfigView'));
  function updateShell(name) {
    var crumb = document.getElementById('workspaceCrumb');
    var labels = { project: '项目详情', preProject: '立项管理　/　1-预立项阶段', projectInit: '立项管理　/　2-立项阶段', productLine: '基础配置　/　2-品线配置', categoryConfig: '基础配置　/　3-品类配置', product: '项目详情　/　产品详情', spuEdit:'开发模板　/　编辑SPU', registration: '品牌管理　/　品牌注册', brandMatrix: '品牌管理　/　品牌矩阵', categoryReview: '商品管理　/　品类审核', productModule: '商品管理　/　' + (document.getElementById('productModuleTitle').textContent || '其他功能') };
    if (crumb) crumb.textContent = '☰　' + (labels[name] || labels.project);
    if (crumb && name === 'approval') crumb.textContent = '☰　立项管理　/　审批管理　/　待审批/待办';
    document.querySelectorAll('.workspace-side-link').forEach(function (el) {
      var sidebarView = name === 'product' ? (shareMode ? 'categoryReview' : 'project') : name;
      el.classList.toggle('active', el.dataset.view === sidebarView);
      if (name === 'productModule') el.classList.toggle('active', el.dataset.view === 'productModule' && el.textContent.includes(document.getElementById('productModuleTitle').textContent));
    });
    document.querySelectorAll('[data-tab-view]').forEach(function (el) {
      el.classList.toggle('active', el.dataset.tabView === (name === 'product' ? (shareMode ? 'categoryReview' : 'project') : name));
    });
    if (shareMode) document.getElementById('shareBackButton').hidden = name !== 'product';
  }
  var originalShow = router.show;
  router.show = function (name) {
    if (shareMode && name !== 'categoryReview' && name !== 'product') return;
    if (lockedMode && lockedViews.indexOf(name) === -1) return;
    if (spuOnlyMode && name !== 'spuEdit') return;
    originalShow(name); updateShell(name);
  };
  window.showBrandMatrixPage = function () { router.show('brandMatrix'); };
  window.showPreProjectPage = function () { router.show('preProject'); };
  window.showProjectInitPage = function () { router.show('projectInit'); };
  window.openProjectDuplicateQuery = function () {
    var dialog = document.getElementById('projectDuplicateDialog');
    if (!dialog) {
      dialog = document.createElement('div');
      dialog.id = 'projectDuplicateDialog';
      dialog.className = 'project-duplicate-dialog';
      dialog.hidden = true;
      dialog.innerHTML = '<div class="project-duplicate-panel" role="dialog" aria-modal="true" aria-label="重复开品查询"><button class="project-duplicate-close" type="button" aria-label="关闭">×</button><h3>重复开品查询</h3><input type="search" aria-label="搜索 SPU 或标题" placeholder="输入 SPU 或产品标题"><div class="project-duplicate-results"></div></div>';
      document.body.appendChild(dialog);
      dialog.addEventListener('click', function (e) { if (e.target === dialog || e.target.closest('.project-duplicate-close')) dialog.hidden = true; });
      dialog.querySelector('input').addEventListener('input', renderProjectDuplicateResults);
      dialog.querySelector('.project-duplicate-results').addEventListener('click', function (e) {
        var button = e.target.closest('[data-spu]');
        if (!button) return;
        dialog.hidden = true;
        openDuplicateDetection(button.dataset.spu);
      });
    }
    dialog.hidden = false;
    dialog.querySelector('input').value = '';
    renderProjectDuplicateResults();
    dialog.querySelector('input').focus();
  };
  function renderProjectDuplicateResults() {
    var dialog = document.getElementById('projectDuplicateDialog');
    var q = dialog.querySelector('input').value.trim().toLowerCase();
    var rows = typeof displayRows !== 'undefined' ? displayRows : spuData;
    var matches = rows.filter(function (item) { return (item.id + ' ' + item.title).toLowerCase().indexOf(q) !== -1; }).slice(0, 30);
    var container = dialog.querySelector('.project-duplicate-results');
    container.replaceChildren();
    matches.forEach(function (item) {
      var button = document.createElement('button');
      button.type = 'button'; button.className = 'project-duplicate-item'; button.dataset.spu = item.id;
      var id = document.createElement('span'); id.textContent = item.id;
      var title = document.createElement('small'); title.textContent = item.title;
      button.append(id, title); container.appendChild(button);
    });
    if (!matches.length) container.textContent = '未找到匹配的 SPU';
  }
  window.showProjectStage = function (name, title) {
    document.getElementById('projectStageTitle').textContent = title;
    router.show('projectStage');
    document.getElementById('workspaceCrumb').textContent = '☰　立项管理　/　' + title;
    document.querySelectorAll('.workspace-side-link').forEach(function (el) { el.classList.toggle('active', el.dataset.view === name); });
  };
  window.showApprovalPage = function () { router.show('approval'); };
  window.showProductLinePage = function () { router.show('productLine'); };
  window.showCategoryConfigPage = function () { router.show('categoryConfig'); };
  window.showRegistrationPage = function () { router.show('registration'); };

  /* ---------- 项目详情：由「预立项阶段 / 立项阶段」列表的「详情」进入 ---------- */
  var projectReturnView = 'preProject';
  var stageLabels = { pre: '预立项阶段', init: '立项阶段' };
  var stageOrder = { pre: 1, init: 2 };
  var stageDone = { pre: ['预立项待申请', '预立项待调研'], init: ['立项待补充资料', '立项待创建商品', '立项待申请'] };
  /* 立项阶段各状态对应的节点显示：是否展示立项阶段信息块 / SPU 列表 / 阶段文案 */
  var initStageView = {
    '立项待补充资料': { phase: true, spu: false, state: '进行中', docs: '待补充', goods: '待创建商品', approval: '未提交', result: '待立项成功' },
    '立项待创建商品': { phase: true, spu: false, state: '进行中', docs: '已补充', goods: '待创建商品', approval: '未提交', result: '待立项成功' },
    '立项待申请': { phase: true, spu: false, state: '进行中', docs: '已补充', goods: '已创建，可下单', approval: '未提交', result: '待立项成功' },
    '立项审核中': { phase: true, spu: true, state: '进行中', docs: '已补充完整', goods: '已创建，可下单', approval: '审核中', result: '待立项成功' }
  };
  function setText(id, value) { var el = document.getElementById(id); if (el) el.textContent = value; }
  function splitLine(line) { return String(line || '').split('->').map(function (s) { return s.trim(); }).filter(Boolean).join(' → '); }
  function fillProjectDetail(project, stage) {
    stage = stage || 'init';
    window.__lastProject = project || null;
    window.__lastProjectStage = stage;
    projectReturnView = stage === 'pre' ? 'preProject' : 'projectInit';
    var p = project || {};
    var name = p.name || '欧洲TCL静音移动空调PDM系列';
    setText('projectTitle', name);
    setText('detailCode', p.code || 'B20260530DEQK');
    setText('detailName', name);
    setText('detailType', p.type || '—');
    setText('detailLine', p.line ? splitLine(p.line) : '电器 → 空调');
    setText('detailGroup', p.group || 'QD015');
    setText('detailDept', p.dept || '家居、厨具、家装…');
    setText('detailDev', p.dev || '孔曼娜');
    setText('detailOps', p.ops || '李媛萌');
    setText('detailGrade', ((p.type || '精品') + ' / ' + (p.grade || 'B级')));
    setText('detailCategory', p.line ? splitLine(p.line) : '家居、厨具、家装制热、制冷设备…');
    setText('detailTags', p.brand ? ('品牌：' + p.brand) : (p.status || '移动空调 / 欧洲市场'));
    setText('detailDesc', p.status ? ('当前节点：' + p.status) : '—');
    var preDone = stage === 'init' || (stageDone.pre || []).indexOf(p.status) !== -1;
    var duplicatePrompt = document.getElementById('projectDuplicatePrompt');
    if (duplicatePrompt) duplicatePrompt.hidden = stage !== 'init';
    var initDone = (stageDone.init || []).indexOf(p.status) !== -1;
    // 未进入立项阶段的预立项项目：不展示立项阶段信息块，也不展示 SPU 列表（尚无商品）
    if (stage === 'pre' && !initDone) {
      document.getElementById('stageInit').style.display = 'none';
      document.getElementById('spuCard').style.display = 'none';
      document.getElementById('phasePre').style.display = '';
      var preHead0 = document.querySelector('#stagePre .phase-head');
      if (preHead0) {
        preHead0.innerHTML = '<span class="phase-number">1</span><b>预立项阶段</b><span>•</span><span>进行中</span>';
      }
      var stageLabel0 = document.getElementById('stageLabel');
      if (stageLabel0) stageLabel0.textContent = '（尚未进入立项阶段，暂无商品列表）';
      // 预立项未完成：后续阶段（备货 / 折叠条）不显示
      ['stageStock', 'phaseStock', 'stageFolds'].forEach(function (id) { var el = document.getElementById(id); if (el) el.style.display = 'none'; });
      return;
    }
    var stageLabel = document.getElementById('stageLabel');
    if (stageLabel) stageLabel.textContent = '';
    var preHead = document.querySelector('#stagePre .phase-head');
    if (preHead) {
      preHead.innerHTML = '<span class="phase-number">1</span><b>预立项阶段</b><span>•</span><span>' + (preDone ? '已完成' : '进行中') + '</span>' + (preDone ? '<span>累计耗时20天</span>' : '');
    }
    document.getElementById('phasePre').style.display = preDone ? '' : 'none';
    var view = initStageView[p.status] || null;
    var initState = '已完成';
    if (view) {
      initState = view.state;
      setText('initDays', '');
      document.getElementById('phaseInit').style.display = view.phase ? '' : 'none';
      document.getElementById('spuCard').style.display = view.spu ? '' : 'none';
      setText('initDocs', view.docs);
      setText('initGoods', view.goods);
      setText('initApproval', view.approval);
      setText('initResult', view.result);
    } else {
      initState = '已完成';
      setText('initDays', '累计耗时123天');
      document.getElementById('phaseInit').style.display = preDone ? '' : 'none';
      document.getElementById('spuCard').style.display = '';
      setText('initDocs', '已补充完整');
      setText('initGoods', '已创建，可下单');
      setText('initApproval', '审批通过');
      setText('initResult', '立项成功');
    }
    var initHead = document.getElementById('initState');
    if (initHead) initHead.textContent = initState;
    // 每次进入详情先复位折叠条（全部收起）
    document.querySelectorAll('.stage-fold').forEach(function (el) { el.classList.remove('open'); });
    document.querySelectorAll('.stage-fold-body').forEach(function (el) { el.classList.remove('open'); });
    syncFoldBtn();
    // 阶段 3 备货阶段 + 后续折叠阶段（上线前筹备 / 首发发货 / 正常销售）：
    // 立项阶段进行中（view 存在）→ 只显示阶段标题「未进行」，不显示表格与折叠条；立项完成 → 显示备货表格 + 折叠条
    var stock = document.getElementById('stageStock');
    var stockPhase = document.getElementById('phaseStock');
    var folds = document.getElementById('stageFolds');
    if (view) {
      if (stock) stock.style.display = '';
      if (stockPhase) stockPhase.style.display = 'none';
      setText('stockState', '未进行');
      setText('stockDays', '');
      if (folds) folds.style.display = 'none';
    } else {
      if (stock) stock.style.display = '';
      if (stockPhase) stockPhase.style.display = '';
      setText('stockState', '进行中');
      setText('stockDays', '累计耗时4天');
      if (folds) folds.style.display = '';
    }
  }
  /* 后续阶段折叠条：点击单条展开/收起；底部按钮一键全部收起 / 全部展开 */
  window.toggleFold = function (el) {
    if (!el) return;
    var key = el.getAttribute('data-fold');
    var body = document.querySelector('.stage-fold-body[data-fold-body="' + key + '"]');
    var open = el.classList.toggle('open');
    if (body) body.classList.toggle('open', open);
    syncFoldBtn();
  };
  function syncFoldBtn() {
    var btn = document.getElementById('foldToggleBtn');
    if (!btn) return;
    var anyOpen = !!document.querySelector('.stage-fold.open');
    btn.textContent = anyOpen ? '收起' : '展开';
  }
  window.toggleAllFolds = function () {
    var anyOpen = !!document.querySelector('.stage-fold.open');
    document.querySelectorAll('.stage-fold').forEach(function (el) {
      el.classList.toggle('open', !anyOpen);
    });
    document.querySelectorAll('.stage-fold-body').forEach(function (el) {
      el.classList.toggle('open', !anyOpen);
    });
    syncFoldBtn();
  };
  window.showProjectDetail = function (project, stage) {
    fillProjectDetail(project, stage);
    router.show('project');
    closeModal();
    window.scrollTo({top: 0, behavior: 'instant'});
  };
  window.backToProjectList = function () { router.show(projectReturnView); };
  var initFrame = document.querySelector('#projectInitView iframe');
  window.addEventListener('message', function (event) {
    var d = event.data;
    if (!d || d.type !== 'open-project-detail') return;
    var fromInit = event.source === (initFrame && initFrame.contentWindow);
    window.showProjectDetail(d.project, d.stage || (fromInit ? 'init' : 'pre'));
  });
  var reviewFrame = document.querySelector('#categoryReviewView iframe');
  var requestedSpu = '';
  var requestedReviewSpu = '';
  var reviewReady = false;
  var queuedSpuSave = null;
  window.categoryReviewProducts = {};
  window.categoryReviewRequests = [];
  window.categoryReviewOptions = [];
  window.submitSpuEditChange = function (payload) {
    if (!reviewReady) { queuedSpuSave = payload; reviewFrame.contentWindow.postMessage({type:'category-review-get-state'}, '*'); return; }
    reviewFrame.contentWindow.postMessage({type:'category-review-save-spu',payload:payload}, '*');
  };
  window.showCategoryReviewPage = function () { router.show('categoryReview'); };
  window.openCategoryReviewForSpu = function (spu) {
    requestedReviewSpu = spu;
    router.show('categoryReview');
    if (reviewReady) { reviewFrame.contentWindow.postMessage({type:'category-review-filter-pending',spu:spu}, '*'); requestedReviewSpu=''; }
  };
  window.showProductModule = function (title) { document.getElementById('productModuleTitle').textContent = title; router.show('productModule'); };
  window.openCategoryChangeFromProduct = function () {
    requestedSpu = typeof activeProductSpu === 'string' ? activeProductSpu : 'PHK_3ES4';
    router.show('categoryReview');
    if (reviewFrame.contentWindow) reviewFrame.contentWindow.postMessage({type:'category-review-open-request',spu:requestedSpu}, '*');
  };
  reviewFrame.addEventListener('load', function () {
    reviewReady = false;
    reviewFrame.contentWindow.postMessage({type:'category-review-get-state'}, '*');
    if (requestedSpu) reviewFrame.contentWindow.postMessage({type:'category-review-open-request',spu:requestedSpu}, '*');
  });
  window.addEventListener('message', function (event) {
    if (event.source !== reviewFrame.contentWindow || !event.data) return;
    if (event.data.type === 'category-review-open-product') { navigateToProduct(event.data.spu); return; }
    if (event.data.type === 'category-review-save-result') { if (typeof handleSpuEditSaveResult === 'function') handleSpuEditSaveResult(event.data); return; }
    if (event.data.type !== 'category-review-state') return;
    window.categoryReviewProducts = event.data.products || {};
    window.categoryReviewRequests = event.data.requests || [];
    window.categoryReviewOptions = event.data.categories || [];
    reviewReady = true;
    if (requestedReviewSpu) { reviewFrame.contentWindow.postMessage({type:'category-review-filter-pending',spu:requestedReviewSpu}, '*'); requestedReviewSpu=''; }
    if (queuedSpuSave) { var payload = queuedSpuSave; queuedSpuSave = null; window.submitSpuEditChange(payload); }
    spuData.forEach(function (item) { if (window.categoryReviewProducts[item.id]?.title) item.title=window.categoryReviewProducts[item.id].title; });
    if (typeof renderTable === 'function') renderTable();
    if (router.current() === 'product' && typeof activeProductSpu === 'string' && typeof renderProductCategoryReview === 'function') renderProductCategoryReview(activeProductSpu);
  });
  var qs = new URLSearchParams(location.search);
  var startParam = qs.get('start');
  var startView = spuOnlyMode ? 'spuEdit' : (shareMode ? 'categoryReview' : (startParam === 'category-review' ? 'categoryReview' : (startParam === 'approval' ? 'approval' : (startParam === 'projectDetail' ? 'project' : (startParam === 'preProject' ? 'preProject' : (startParam === 'projectInit' ? 'projectInit' : 'project'))))));
  router.show(startView);
  if (startView === 'project') {
    // 直接打开 index.html 时保留默认演示项目（欧洲TCL移动空调，已完成预立项与立项）；带 code 进入时用列表记录填充。
    if (startParam === 'projectDetail' && qs.get('code')) {
      var rec = null;
      ['projectInitView', 'preProjectView'].forEach(function (id) {
        if (rec) return;
        var f = document.getElementById(id);
        var w = f && f.contentWindow;
        if (w && w.PROJECT_PAGE && Array.isArray(w.PROJECT_PAGE.rows)) {
          rec = w.PROJECT_PAGE.rows.filter(function (x) { return x.code === qs.get('code'); })[0] || null;
        }
      });
      fillProjectDetail(rec || {code: qs.get('code')}, qs.get('stage') || 'init');
    }
  }
  if (spuOnlyMode && typeof openSpuEditor === 'function') openSpuEditor(activeProductSpu);
})();

