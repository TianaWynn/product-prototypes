# product-prototypes

产品交互原型与产品方案文档，通过 GitHub Pages 发布。

## 目录结构

- `index.html`、`assets/`：交互原型入口与公共导航。左侧“品牌管理 → 品牌矩阵”打开新增页面；“立项管理 → 立项详情 · 重复品检测”进入原有需求。
- `pages/brand-matrix.html`：品牌矩阵独立页面；`assets/css/brand-matrix.css` 为样式，`assets/js/data/brand-matrix-data.js` 为基础样例记录，`assets/js/data/garvee-registration-data.js` 为 Garvee 导出记录，`assets/js/data/garvee-store-samples.js` 区分截图可见店铺与补充的模拟店铺，`assets/js/data/brand-matrix-demo.js` 负责按品牌和注册地合并及补演示值，`assets/js/features/brand-matrix.js` 为页面交互。矩阵以“品牌 × 注册地”为一行，包含 37 个展示字段。同注册地的多个注册记录将授权号、授权品类等以“、”合并。基础字段节选自 2026-11-19 品牌管理与品牌注册导出，导出字段的空值保持空白；Caroline's Home 的备案、授权店铺取自用户提供的授权弹窗截图。Garvee 店铺只有截图可见名称有来源，其他店铺用于模拟大量授权场景，不代表真实总数。支持筛选、分页、表头排序、按字段组横向定位、保存列设置，以及导出显示列或全部字段。
- `docs/`：**产品方案区，与原型分开**。一个方案一个子目录，目录内自带 `index.html` 和 `img/`，不与其他方案共用资源。后续新增方案，在 `docs/` 下再建一个同级子目录即可。

> 命名约定：方案目录内的**文件名一律用 ASCII**（`index.html`、`skill.html`、`img/01-xxx.png`），中文只写在页面标题和正文里 —— GitHub Pages 对非 ASCII 文件名的资源会返回 404。仓库根的 `.nojekyll` 让站点按纯静态文件发布，不做 Jekyll 构建。

| 方案 | 路径 |
| --- | --- |
| 重复品检测产品方案 V1.0 | `docs/duplicate-detection-v1.0/` |

## 在线地址

- 交互原型：https://tianawynn.github.io/product-prototypes/
- 重复品检测产品方案 V1.0：https://tianawynn.github.io/product-prototypes/docs/duplicate-detection-v1.0/
