# product-prototypes

产品交互原型与产品方案文档，通过 GitHub Pages 发布。

## 目录结构

- `index.html`、`assets/`：交互原型入口与公共导航。左侧“品牌管理 → 品牌矩阵”打开新增页面；“立项管理 → 1-预立项阶段 / 2-立项阶段”打开项目记录列表。
- `pages/pre-project.html`、`pages/project-initiation.html`：立项管理的两个阶段列表页，与真实系统一致为「一条条项目记录」形态（说明卡 + 筛选 + 12 列表格 + 行内操作 + 分页）。两者共用 `assets/css/project-list.css` 与 `assets/js/features/project-list-page.js`，各自在页面内定义 `window.PROJECT_PAGE` 数据与状态文案。行内「详情」通过 `postMessage` 把项目记录带给外壳 `index.html` 的项目详情视图，详情页按记录状态动态展示预立项/立项阶段信息块与 SPU 列表，「返回」回到来源列表。
- `pages/brand-matrix.html`：品牌矩阵独立页面；`assets/css/brand-matrix.css` 为样式，`assets/js/data/brand-matrix-data.js` 为基础样例记录和 25 个系统可选注册地，`assets/js/data/garvee-registration-data.js` 为 Garvee 导出记录，`assets/js/data/garvee-store-samples.js` 区分截图可见店铺与补充的模拟店铺，`assets/js/data/brand-matrix-demo.js` 负责按品牌和注册地合并及补演示值，`assets/js/features/brand-matrix.js` 为页面交互。矩阵以“品牌 × 注册地”为一行，包含 37 个展示字段。同注册地的多个注册记录将授权号、授权品类等以“、”合并。“是否使用”按本行备案店铺或授权店铺是否有值判断。“是否店铺停用”逐店显示解除过备案或授权的店铺状态，格式为“店铺名：关闭弃号／暂时关闭”，当前未使用的品牌也保留停用记录。基础字段节选自 2026-11-19 品牌管理与品牌注册导出，导出字段的空值在表格显示为横杠、在导出中保持空白；Caroline's Home 的备案、授权店铺取自用户提供的授权弹窗截图。Garvee 店铺只有截图可见名称有来源，其他店铺用于模拟大量授权场景，不代表真实总数。历史解除备案、解除授权与关闭店铺情况均为演示数据。支持筛选、分页、GMV 及品类等销售额排序、按字段组横向定位、拖动表头边线调整并保存列宽、保存列设置，以及导出显示列或全部字段。
- `docs/`：**产品方案区，与原型分开**。一个方案一个子目录，目录内自带 `index.html` 和 `img/`，不与其他方案共用资源。后续新增方案，在 `docs/` 下再建一个同级子目录即可。

## 品牌矩阵单页发布

品牌矩阵的唯一维护位置仍是 `pages/brand-matrix.html` 与对应的 `assets/` 文件。独立分享页的系统边框由 `publishing/brand-matrix-shell.html` 和同目录 CSS 维护。运行 `scripts/build-brand-matrix-site.ps1` 后，会在同级的 `brand-matrix-site/dist/` 生成只含品牌矩阵的发布文件；它不包含总入口、重复品页面或其他原型。该目录是发布副本，修改页面时请先改本项目，再重新生成并发布，避免维护两套内容。

业务演示链接：<https://tianawynn.github.io/brand-matrix-prototype/>，源码仓库：<https://github.com/TianaWynn/brand-matrix-prototype>。更新时先运行 `scripts/build-brand-matrix-site.ps1`，再将生成的 `brand-matrix-site/dist/` 内容同步到同级 `brand-matrix-github/` 并推送；GitHub Pages 从该仓库的 `main` 分支根目录发布。表头右侧可拖动调整列宽，鼠标移到任意单元格的下边框可拖动调整该行高度；两种设置均保存在当前浏览器。

> 命名约定：方案目录内的**文件名一律用 ASCII**（`index.html`、`skill.html`、`img/01-xxx.png`），中文只写在页面标题和正文里 —— GitHub Pages 对非 ASCII 文件名的资源会返回 404。仓库根的 `.nojekyll` 让站点按纯静态文件发布，不做 Jekyll 构建。

| 方案 | 路径 |
| --- | --- |
| 重复品检测产品方案 V1.0 | `docs/duplicate-detection-v1.0/` |

## 在线地址

- 交互原型：https://tianawynn.github.io/product-prototypes/
- 仅编辑 SPU · 产品资料（图片侵权风险检测）：https://tianawynn.github.io/product-prototypes/?start=spu-edit
- 预立项阶段列表：https://tianawynn.github.io/product-prototypes/?start=preProject
- 立项阶段列表：https://tianawynn.github.io/product-prototypes/?start=projectInit
- 重复品检测产品方案 V1.0：https://tianawynn.github.io/product-prototypes/docs/duplicate-detection-v1.0/
