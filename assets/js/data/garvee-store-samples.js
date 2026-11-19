// 用户截图中可见的 Garvee 授权店铺名称，按截图的“品牌注册地”归类。
// 截图只是部分清单，不能据此推断真实授权店铺总数。
const garveeVisibleStores = {
  '美国': ['garveeit', 'Aliexpress-Velvet', 'AliExpress-WENQI', 'AliExpress-ViralHaven', 'AliExpress-AUTO', 'Kivo-JP'],
  '欧盟': ['garveede'],
  '日本': ['Power Universe-JP', 'VC_JingDu_JP'],
  '墨西哥': ['Garvee Mexico']
};

// 仅为原型模拟大量店铺的展示和导出效果；这些名称不是截图中的真实记录。
const garveeExtraDemoStores = {
  '美国': Array.from({ length: 18 }, function (_, i) { return 'Garvee_US_Demo_' + String(i + 1).padStart(2, '0'); }),
  '欧盟': Array.from({ length: 7 }, function (_, i) { return 'Garvee_EU_Demo_' + String(i + 1).padStart(2, '0'); }),
  '日本': Array.from({ length: 4 }, function (_, i) { return 'Garvee_JP_Demo_' + String(i + 1).padStart(2, '0'); }),
  '墨西哥': ['Garvee_MX_Demo_01', 'Garvee_MX_Demo_02']
};
