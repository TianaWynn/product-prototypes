// 原型展示数据：先按品牌 + 注册地归并注册记录，再给导出表未覆盖的字段补演示值。
// 品牌管理、品牌注册导出字段，以及 Caroline's Home 的店铺名称保留原始取值。
function joinDistinct(values) {
  return Array.from(new Set(values.filter(function (value) { return value !== null && value !== undefined && value !== ''; }))).join('、');
}

function mergeRegistrationRows(source) {
  var byBrandRegion = new Map();
  source.forEach(function (item) {
    var key = item.brand + '\u0000' + item.region;
    if (!byBrandRegion.has(key)) byBrandRegion.set(key, []);
    byBrandRegion.get(key).push(item);
  });
  return Array.from(byBrandRegion.values()).map(function (items) {
    var merged = Object.assign({}, items[0]);
    ['lic', 'cat', 'comp', 'tel', 'regTime', 'regNo', 'valid', 'regStatus', 'regMethod', 'applyDept'].forEach(function (field) {
      merged[field] = joinDistinct(items.map(function (item) { return item[field]; }));
    });
    merged.ba = Array.from(new Set(items.flatMap(function (item) { return item.ba || []; })));
    merged.au = Array.from(new Set(items.flatMap(function (item) { return item.au || []; })));
    return merged;
  }).sort(function (left, right) {
    if (left.brand === 'Garvee' && right.brand !== 'Garvee') return -1;
    if (right.brand === 'Garvee' && left.brand !== 'Garvee') return 1;
    if (left.brand !== 'Garvee') return 0;
    var preferred = ['美国', '欧盟', '英国', '日本', '加拿大', '中国'];
    var leftOrder = preferred.indexOf(left.region);
    var rightOrder = preferred.indexOf(right.region);
    if (leftOrder !== rightOrder) return (leftOrder < 0 ? 99 : leftOrder) - (rightOrder < 0 ? 99 : rightOrder);
    return left.region.localeCompare(right.region, 'zh-CN');
  });
}

function demoTop3(names, total) {
  return names.map(function (name, index) {
    var share = [52, 28, 12][index];
    return { n: name, v: Math.round(total * share / 100).toLocaleString('en-US'), p: share + '%' };
  });
}

var demoCategories = [
  ['家居', '户外', '厨具'], ['汽配', '工具', '户外'], ['家居', '庭院', '收纳'],
  ['家具', '家居', '收纳'], ['厨具', '家居', '小家电'], ['灯具', '家电', '配件'],
  ['灯具', '家居', '户外'], ['小家电', '汽配', '户外'], ['小家电', '户外', '庭院']
];
var demoPlatforms = [['Amazon', 'Amazon_VC', 'Walmart'], ['Amazon', 'eBay', 'TikTok'], ['Amazon', 'OTTO', 'eBay']];
var regionCode = { '美国': 'US', '日本': 'JP', '欧盟': 'EU', '英国': 'UK', '德国': 'DE', '加拿大': 'CA' };

const rows = mergeRegistrationRows(registrationRows).map(function (row, index) {
  var sample = Object.assign({}, row);
  var annualSamples = [11800000, 8240000, 6120000, 4360000, 3810000, 2840000, 2410000, 320100, 4920000];
  var annual = Math.round(annualSamples[index % annualSamples.length] * (1 + Math.floor(index / annualSamples.length) * 0.09));
  var inactive = sample.brand === 'ACHICOO' && sample.region === '日本';
  var code = regionCode[sample.region] || sample.region;
  var categoryNames = demoCategories[index % demoCategories.length];
  var departmentNames = [sample.dept || '运营管理部', '星科一部', '资源管理部'];
  var platformNames = demoPlatforms[index % demoPlatforms.length];
  var shopBase = sample.brand.replace(/[^A-Za-z0-9]/g, '') + '_' + code;

  // 上述导出字段中的空值保留为空；只为未出现在导出表中的字段补模拟值。
  if (!sample.status) sample.status = index % 4 === 0 ? '' : '启用';
  if (!sample.ba.length) sample.ba = [shopBase + '_备案'];
  if (sample.brand === 'Garvee') {
    var visibleStores = garveeVisibleStores[sample.region] || [];
    var extraDemoStores = garveeExtraDemoStores[sample.region] || [shopBase + '_Demo_01', shopBase + '_Demo_02'];
    sample.au = visibleStores.concat(extraDemoStores);
    sample.auObservedCount = visibleStores.length;
  } else if (!sample.au.length) {
    sample.au = [shopBase + '_授权', shopBase + '_VC'];
  }
  if (sample.brand === "Caroline's Home") {
    sample.auObservedCount = sample.au.length;
    sample.baObservedCount = sample.ba.length;
  }

  sample.used = !inactive;
  sample.cur = inactive ? null : {
    cat: demoTop3(categoryNames, annual),
    dept: demoTop3(departmentNames, annual),
    plat: demoTop3(platformNames, annual),
    stop: index === 4 ? [shopBase + '：暂停'] : []
  };
  sample.his = {
    cat: demoTop3(categoryNames, Math.round(annual * 1.12)),
    dept: demoTop3(departmentNames, Math.round(annual * 1.12)),
    plat: demoTop3(platformNames, Math.round(annual * 1.12)),
    ba: sample.ba.concat(index % 3 === 0 ? [shopBase + '_历史'] : []),
    au: sample.au.concat(index % 3 === 1 ? [shopBase + '_旧授权'] : []),
    rba: index % 3 === 0 ? [shopBase + '_历史'] : [],
    rau: index % 3 === 1 ? [shopBase + '_旧授权'] : [],
    closed: index === 4 ? [shopBase + '：关闭'] : []
  };
  sample.g1 = (inactive ? 0 : Math.round(annual / 12)).toLocaleString('en-US');
  sample.g3 = (inactive ? 0 : Math.round(annual / 4)).toLocaleString('en-US');
  sample.g12 = annual.toLocaleString('en-US');
  return sample;
});
