const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'pages/pre-project.html'), 'utf8');
for (const match of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)) {
  if (match[1].trim()) new Function(match[1]);
}
if (!html.includes('id="createBtn"') || html.includes('id="scenarioSelect"') || html.includes("document.getElementById('name').value='仿真绿植'") || html.includes('id="recommendBtn"') || html.includes('id="aiRecommendShade"') || html.includes('id="recommendBox"')) {
  throw Error('页面仍包含示例选择、预填名称或旧版推荐面板');
}
const elements = new Map();
const timers = new Map();
let now = 0;
let nextTimerId = 1;
function advance(ms) {
  now += ms;
  for (const [id, timer] of Array.from(timers)) {
    if (timer.due <= now) {
      timers.delete(id);
      timer.handler();
    }
  }
}
function element(id) {
  if (!elements.has(id)) {
    const listeners = {};
    const classes = new Set();
    elements.set(id, {
      id, value: '', textContent: '', innerHTML: '', hidden: false,
      options: [],
      classList: {add: value => classes.add(value), remove: (...values) => values.forEach(value => classes.delete(value)), contains: value => classes.has(value)},
      addEventListener(type, handler) { (listeners[type] ||= []).push(handler); },
      fire(type) {
        const event = {target: this, defaultPrevented: false, preventDefault() { this.defaultPrevented = true; }, stopPropagation() {}, stopImmediatePropagation() {}};
        (listeners[type] || []).forEach(handler => handler(event));
        return event;
      },
      querySelectorAll(selector) {
        if (id !== 'lineChildren' || selector !== '.line-child') return [];
        this.childButtons = Array.from(this.innerHTML.matchAll(/class="line-child[^"]*" data-code="([^"]+)"/g), match => {
          const handlers = {};
          return {
            dataset: {code: match[1]},
            addEventListener(type, handler) { handlers[type] = handler; },
            fire(type) { handlers[type](); },
          };
        });
        return this.childButtons;
      },
      setAttribute() {}, focus() {},
    });
  }
  return elements.get(id);
}
const context = {
  document: {getElementById: element, addEventListener() {}},
  setTimeout(handler, delay) {
    const id = nextTimerId++;
    timers.set(id, {handler, due: now + delay});
    return id;
  },
  clearTimeout(id) { timers.delete(id); },
  Event: class Event {},
};
context.window = context;
vm.createContext(context);
for (const file of [
  'assets/js/data/product-lines-skill.js',
  'assets/js/features/pre-project-skill-sim.js',
  'assets/js/features/pre-project-recommend.js'
]) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context);

element('createBtn').fire('click');
if (!element('lineInlineLoading').hidden || element('formLine').value) throw Error('空白项目名称不应触发 AI 匹配');
element('name').value = '仿真绿植';
element('name').fire('input');
element('grade').value = 'A级';
element('group').value = 'GD184';
element('department').value = '开发中心';
if (!element('form').fire('submit').defaultPrevented || element('linePicker').textContent !== '请选择' || element('linePicker').classList.contains('invalid')) {
  throw Error('只缺少品线时应拦截提交并打开下拉，不应显示红色提示');
}
element('name').fire('blur');
if (element('lineInlineLoading').textContent !== 'AI 正在匹配品线…') throw Error('首次填写应显示 AI 正在匹配品线');
if (element('formLine').value || !element('lineStatus').hidden || element('lineInlineLoading').hidden) {
  throw Error('开始匹配时应只在品线框右侧显示等待状态，且不能立即带出品线');
}
if (element('linePicker').textContent !== '请选择' || element('lineInlineLoading').hidden || !element('linePicker').classList.contains('matching')) {
  throw Error('品线框右侧应显示匹配进度，展开下拉时仍可看见');
}
if (!element('lineAiBadge').hidden) throw Error('匹配期间不应提前显示 AI 已匹配标识');
advance(3500);
element('name').fire('blur');
advance(3499);
if (element('formLine').value) throw Error('不足 7 秒时不应带出品线');
advance(1);
if (element('formLine').value !== 'XS-3624C05' || !element('linePicker').classList.contains('ai-filled') || element('lineStatus').textContent !== '✧ 默认品线由 AI 根据项目名称匹配，可手动调整。') {
  throw Error('打开弹窗后确定推荐未自动回填品线');
}
if (element('lineAiBadge').hidden) throw Error('AI 成功带出品线后应显示简短标识');
element('lineDropdown').hidden = true;
element('linePicker').fire('click');
const confirmedAiLine = element('lineChildren').childButtons.find(button => button.dataset.code === 'XS-3624C05');
if (!confirmedAiLine) throw Error('下拉列表中应能找到 AI 已带出的品线');
confirmedAiLine.fire('click');
if (element('formLine').value !== 'XS-3624C05' || element('lineAiBadge').textContent !== '✧ AI 已匹配' || element('lineDropdown').hidden !== true) {
  throw Error('再次点击 AI 已推荐品线应保留原值和 AI 已匹配标识');
}
element('name').value = '户外露营桌椅';
element('name').fire('input');
if (element('formLine').value !== 'XS-3624C05') throw Error('项目名称改变时应保留旧品线供核对');
if (element('linePicker').classList.contains('ai-filled')) throw Error('项目名称改变后仍显示 AI 推荐标记');
if (!element('lineAiBadge').hidden) throw Error('项目名称改变后仍显示旧 AI 匹配标识');
if (element('linePicker').textContent !== '家居家纺 → 绿植装饰' || element('linePicker').classList.contains('matching') || !element('lineInlineLoading').hidden) throw Error('改名时旧品线应保留，但旧匹配进度应清除');
if (element('lineStatus').textContent) throw Error('改名后不应自动推荐');
element('name').fire('blur');
if (element('lineInlineLoading').textContent !== 'AI 正在重新匹配品线…') throw Error('改名后应显示 AI 正在重新匹配品线');
if (element('form').fire('submit').defaultPrevented) throw Error('重新匹配期间已有品线时应允许确认');
advance(7000);
if (element('lineStatus').textContent !== '暂未匹配到合适品线，请手动选择' || element('formLine').value !== 'XS-3624C05') {
  throw Error('人工确认场景应保留旧品线并提示手动选择');
}
if (element('form').fire('submit').defaultPrevented) throw Error('未匹配到结果但已有品线时应允许确认');
element('name').value = '新品项目';
element('name').fire('input');
element('name').fire('blur');
advance(7000);
if (element('lineStatus').textContent !== '暂未匹配到合适品线，请手动选择' || element('formLine').value !== 'XS-3624C05') {
  throw Error('无匹配场景应保留旧品线并提示手动选择');
}
element('name').value = '草坪修剪机';
element('name').fire('input');
element('name').fire('blur');
advance(7000);
if (element('formLine').value !== 'XS-CC61B17') {
  throw Error('改名后离开名称框应回填确定的品线');
}
element('name').value = '仿真绿植';
element('name').fire('input');
element('name').fire('blur');
advance(3500);
element('name').value = '草坪修剪机';
element('name').fire('input');
element('name').fire('blur');
advance(3500);
if (element('formLine').value !== 'XS-CC61B17') throw Error('旧名称的匹配结果不应覆盖当前保留的品线');
advance(3500);
if (element('formLine').value !== 'XS-CC61B17') throw Error('新名称的匹配结果未按时带出');
element('name').value = '仿真绿植';
element('name').fire('input');
element('name').fire('blur');
element('lineDropdown').hidden = true;
element('linePicker').fire('click');
advance(7000);
if (element('formLine').value !== 'XS-3624C05' || element('lineDropdown').hidden) {
  throw Error('查看下拉框时应带出 AI 结果，但不能收起列表');
}
const manualLine = element('lineChildren').childButtons.find(button => button.dataset.code !== 'XS-3624C05');
if (!manualLine) throw Error('缺少可手动改选的二级品线');
manualLine.fire('click');
if (element('formLine').value !== manualLine.dataset.code || !element('lineDropdown').hidden || element('linePicker').classList.contains('ai-filled')) {
  throw Error('开发手动选择二级品线后应覆盖 AI 结果');
}
if (!element('lineAiBadge').hidden) throw Error('手动改选后仍显示 AI 已匹配标识');
element('name').value = '草坪修剪机';
element('name').fire('input');
if (element('formLine').value !== manualLine.dataset.code) throw Error('修改名称时应保留手动选择的品线');
element('name').fire('blur');
if (!element('lineInlineLoading').hidden || timers.size) throw Error('人工选定品线后改名不应再次启动无展示的 AI 匹配');
advance(7000);
if (element('formLine').value !== manualLine.dataset.code) throw Error('改名后应保留开发手动选择的品线');
if (element('form').fire('submit').defaultPrevented) throw Error('人工品线在改名后应允许提交');
element('createBtn').fire('click');
element('name').value = '仿真绿植';
element('name').fire('input');
element('name').fire('blur');
element('lineDropdown').hidden = true;
element('linePicker').fire('click');
const duringMatchChoice = element('lineChildren').childButtons.find(button => button.dataset.code !== 'XS-3624C05');
if (!duringMatchChoice) throw Error('缺少匹配期间可手动选择的品线');
duringMatchChoice.fire('click');
advance(7000);
if (element('formLine').value !== duringMatchChoice.dataset.code || element('linePicker').classList.contains('ai-filled')) {
  throw Error('匹配期间手动选择后，不应被晚到的 AI 结果覆盖');
}
element('createBtn').fire('click');
element('name').value = '收纳用品';
element('name').fire('input');
element('name').fire('blur');
advance(7000);
if (element('formLine').value !== 'XS-045-009' || element('lineAiBadge').textContent !== '✧ AI 已匹配' || element('lineStatus').textContent !== '✧ 默认品线由 AI 根据项目名称匹配，可手动调整。') {
  throw Error('单条最优候选应自动带出并统一显示 AI 已匹配');
}
element('linePicker').fire('click');
const reviewLine = element('lineChildren').childButtons.find(button => button.dataset.code === 'XS-045-009');
reviewLine.fire('click');
if (element('lineAiBadge').textContent !== '✧ AI 已匹配') throw Error('再次选择同一条 AI 候选不应出现额外确认状态');
element('createBtn').fire('click');
element('name').value = '延长围栏';
element('name').fire('input');
element('name').fire('blur');
advance(7000);
if (element('formLine').value !== 'XS-F82587F' || element('lineAiBadge').textContent !== '✧ AI 已匹配') throw Error('延长围栏的单条最优候选应带出并统一标识');
element('createBtn').fire('click');
element('name').value = '车棚';
element('name').fire('input');
element('name').fire('blur');
advance(7000);
if (element('formLine').value || element('lineStatus').textContent !== '暂未匹配到合适品线，请手动选择') throw Error('零候选人工复核场景不应自动带出');
console.log('7 秒模拟等待、自由填写顺序、最终有品线即可确认、改名保留品线和手动选择优先通过');
