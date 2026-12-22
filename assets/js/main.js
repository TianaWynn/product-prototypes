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
  router.register('approval', document.getElementById('approvalView'));
  router.register('productLine', document.getElementById('productLineView'));
  function updateShell(name) {
    var crumb = document.getElementById('workspaceCrumb');
    var labels = { project: '商品管理　/　商品列表', preProject: '立项管理　/　1-预立项阶段', productLine: '基础配置　/　2-品线配置', product: '商品管理　/　产品详情', spuEdit:'开发模板　/　编辑SPU', registration: '品牌管理　/　品牌注册', brandMatrix: '品牌管理　/　品牌矩阵', categoryReview: '商品管理　/　品类审核', productModule: '商品管理　/　' + (document.getElementById('productModuleTitle').textContent || '其他功能') };
    if (crumb) crumb.textContent = '☰　' + (labels[name] || labels.project);
    if (crumb && name === 'approval') crumb.textContent = '☰　立项管理　/　审批管理　/　待审批/待办';
    document.querySelectorAll('.workspace-side-link').forEach(function (el) {
      var sidebarView = name === 'product' ? (shareMode ? 'categoryReview' : 'project') : name;
      var matched = el.dataset.view === sidebarView;
      if (sidebarView === 'project') matched = matched && el.textContent.includes('商品列表');
      if (name === 'productModule') matched = matched && el.textContent.includes(document.getElementById('productModuleTitle').textContent);
      el.classList.toggle('active', matched);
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
  window.showApprovalPage = function () { router.show('approval'); };
  window.showProductLinePage = function () { router.show('productLine'); };
  window.showRegistrationPage = function () { router.show('registration'); };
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
  var startParam = new URLSearchParams(location.search).get('start');
  router.show(spuOnlyMode ? 'spuEdit' : (shareMode ? 'categoryReview' : (startParam === 'category-review' ? 'categoryReview' : (startParam === 'approval' ? 'approval' : 'project'))));
  if (spuOnlyMode && typeof openSpuEditor === 'function') openSpuEditor(activeProductSpu);
})();

