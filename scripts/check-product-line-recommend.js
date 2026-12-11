const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = path.resolve(__dirname, '..');
const context = {};
context.window = context;
vm.createContext(context);
for (const file of ['assets/js/data/product-lines-skill.js', 'assets/js/features/pre-project-skill-sim.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context);
}
if (!context.productLineSkillSimulation.valid) throw Error('配置校验失败');
const byCode = new Map(context.productLineSkillData.records.map(record => [record.code, record]));
const cases = [
  ['仿真绿植', 'SUCCESS', ['绿植装饰']],
  ['园艺车', 'SUCCESS', ['户外推车']],
  ['车棚', 'NEED_MANUAL_REVIEW', []],
  ['收纳用品', 'NEED_MANUAL_REVIEW', ['收纳用品']],
  ['延长围栏', 'NEED_MANUAL_REVIEW', ['花架屏风']],
  ['仿真绿植盆栽', 'SUCCESS', ['绿植装饰']],
  ['户外露营桌椅', 'NEED_MANUAL_REVIEW', ['露营系列', '桌子类', '椅子类']],
  ['草坪修剪机', 'SUCCESS', ['庭院工具']],
  ['方形种植盆', 'SUCCESS', ['种植']],
  ['拳击袋支架', 'SUCCESS', ['健身器材']],
  ['户外折叠躺椅', 'SUCCESS', ['躺椅']],
  ['宠物电动喂食器', 'SUCCESS', ['宠物电器']],
  ['宠物自动喂食器', 'NEED_MANUAL_REVIEW', ['宠物电器', '宠物用品其他']],
  ['女士泳装', 'SUCCESS', ['泳装']],
  ['收纳柜', 'NEED_MANUAL_REVIEW', ['柜子', '收纳用品', '收纳五金']],
  ['新品项目', 'NO_MATCH', []],
  [' ', 'INVALID_INPUT', []],
];
for (const [query, expectedStatus, expectedNames] of cases) {
  const result = context.productLineSkillSimulation.recommend(query);
  const names = result.recommendations.map(item => item.line_name);
  if (result.status !== expectedStatus || JSON.stringify(names) !== JSON.stringify(expectedNames)) {
    throw Error(`${query}: ${result.status} ${names.join(', ')}；期望 ${expectedStatus} ${expectedNames.join(', ')}`);
  }
  const expectedVersion = result.status === 'INVALID_INPUT' ? null : context.productLineSkillData.metadata.config_version;
  if (result.config_version !== expectedVersion) throw Error('配置版本不一致');
  if (result.status === 'SUCCESS' && names.length !== 1) throw Error('明确匹配应只有一个结果');
  if (result.status === 'NEED_MANUAL_REVIEW' && names.length > 3) throw Error('人工复核最多三个候选');
  for (const item of result.recommendations) {
    const record = byCode.get(item.line_code);
    if (!record || record.active !== 1 || record.is_leaf !== 1) throw Error(`${query}: 返回非启用末级品线`);
    if (!item.display_reason || !item.reason || item.display_reason.length > 40) throw Error(`${query}: 推荐理由格式错误`);
    if (item.line_path !== record.line_path) throw Error(`${query}: 路径不一致`);
  }
  console.log(`${query || '空名称'}: ${result.status} ${names.join(' / ')}`);
}
const emptyContext = {};
emptyContext.window = emptyContext;
vm.createContext(emptyContext);
vm.runInContext(fs.readFileSync(path.join(root, 'assets/js/features/pre-project-skill-sim.js'), 'utf8'), emptyContext);
const configError = emptyContext.productLineSkillSimulation.recommend('草坪修剪机');
if (configError.status !== 'CONFIG_ERROR' || configError.config_version !== null || configError.recommendations.length) {
  throw Error('缺少配置时应返回 CONFIG_ERROR');
}
console.log('缺少配置: CONFIG_ERROR');
