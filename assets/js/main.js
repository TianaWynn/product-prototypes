/* main.js — 启动引导（唯一入口逻辑）。
   注册顶层视图并启动路由。业务模块通过 index.html 中的 <script> 按依赖顺序加载。 */
(function () {
  var router = window.App && window.App.router;
  if (!router) { console.error('[main] router 未加载'); return; }

  router.register('project', document.getElementById('projectView'));
  router.register('product', document.getElementById('productView'));
  router.register('registration', document.getElementById('registrationView'));
  router.register('brandMatrix', document.getElementById('brandMatrixView'));
  function updateShell(name) {
    var crumb = document.getElementById('workspaceCrumb');
    var labels = { project: '立项管理　/　详情', product: '立项管理　/　产品详情', registration: '品牌管理　/　品牌注册', brandMatrix: '品牌管理　/　品牌矩阵' };
    if (crumb) crumb.textContent = '☰　' + (labels[name] || labels.project);
    document.querySelectorAll('.workspace-side-link').forEach(function (el) {
      el.classList.toggle('active', el.dataset.view === (name === 'product' ? 'project' : name));
    });
    document.querySelectorAll('[data-tab-view]').forEach(function (el) {
      el.classList.toggle('active', el.dataset.tabView === (name === 'product' ? 'project' : name));
    });
  }
  var originalShow = router.show;
  router.show = function (name) { originalShow(name); updateShell(name); };
  window.showBrandMatrixPage = function () { router.show('brandMatrix'); };
  window.showRegistrationPage = function () { router.show('registration'); };
  router.show('brandMatrix');
})();
