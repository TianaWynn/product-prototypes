const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'pages/pre-project.html'), 'utf8');
for (const match of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)) {
  if (match[1].trim()) new Function(match[1]);
}
if (!html.includes('id="createBtn"') || html.includes('id="recommendBtn"') || html.includes('id="aiRecommendShade"') || html.includes('id="recommendBox"')) {
  throw Error('页面仍包含推荐按钮或旧版推荐面板');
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
      options: id === 'scenarioSelect' ? [
        {value: ''}, {value: '仿真绿植'}, {value: '草坪修剪机'},
        {value: '户外露营桌椅'}, {value: '新品项目'}
      ] : [],
      classList: {add: value => classes.add(value), remove: (...values) => values.forEach(value => classes.delete(value)), contains: value => classes.has(value)},
      addEventListener(type, handler) { (listeners[type] ||= []).push(handler); },
      fire(type) { (listeners[type] || []).forEach(handler => handler({target: this, stopPropagation() {}})); },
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

element('name').value = '仿真绿植';
element('createBtn').fire('click');
if (element('formLine').value || element('lineStatus').textContent !== '正在匹配品线，请稍候…') {
  throw Error('开始匹配时应显示等待状态，且不能立即带出品线');
}
advance(6000);
element('name').fire('blur');
advance(5999);
if (element('formLine').value) throw Error('不足 12 秒时不应带出品线');
advance(1);
if (element('formLine').value !== 'XS-3624C05' || !element('linePicker').classList.contains('ai-filled') || element('lineStatus').textContent !== '✧ 默认品线由 AI 根据项目名称匹配，可手动调整。') {
  throw Error('打开弹窗后确定推荐未自动回填品线');
}
element('name').value = '户外露营桌椅';
element('name').fire('input');
if (element('formLine').value) throw Error('项目名称改变后仍保留旧品线');
if (element('linePicker').classList.contains('ai-filled')) throw Error('项目名称改变后仍显示 AI 推荐标记');
if (element('lineStatus').textContent) throw Error('改名后不应自动推荐');
element('name').fire('blur');
advance(12000);
if (element('lineStatus').textContent !== '需人工确认，请手动选择品线' || element('formLine').value) {
  throw Error('人工确认场景不应自动回填品线');
}
element('name').value = '新品项目';
element('name').fire('input');
element('name').fire('blur');
advance(12000);
if (element('lineStatus').textContent !== '暂无匹配品线，请手动选择' || element('formLine').value) {
  throw Error('无匹配场景不应自动回填品线');
}
element('name').value = '草坪修剪机';
element('name').fire('input');
element('name').fire('blur');
advance(12000);
if (element('formLine').value !== 'XS-CC61B17') {
  throw Error('改名后离开名称框应回填确定的品线');
}
element('name').value = '仿真绿植';
element('name').fire('input');
element('name').fire('blur');
advance(6000);
element('name').value = '草坪修剪机';
element('name').fire('input');
element('name').fire('blur');
advance(6000);
if (element('formLine').value) throw Error('旧名称的匹配结果不应覆盖新名称');
advance(6000);
if (element('formLine').value !== 'XS-CC61B17') throw Error('新名称的匹配结果未按时带出');
element('name').value = '仿真绿植';
element('name').fire('input');
element('name').fire('blur');
element('lineDropdown').hidden = true;
element('linePicker').fire('click');
advance(12000);
if (element('formLine').value !== 'XS-3624C05' || element('lineDropdown').hidden) {
  throw Error('查看下拉框时应带出 AI 结果，但不能收起列表');
}
const manualLine = element('lineChildren').childButtons.find(button => button.dataset.code !== 'XS-3624C05');
if (!manualLine) throw Error('缺少可手动改选的二级品线');
manualLine.fire('click');
if (element('formLine').value !== manualLine.dataset.code || !element('lineDropdown').hidden || element('linePicker').classList.contains('ai-filled')) {
  throw Error('开发手动选择二级品线后应覆盖 AI 结果');
}
console.log('12 秒模拟等待、打开下拉不中断匹配、手动改选优先和无匹配交互通过');
