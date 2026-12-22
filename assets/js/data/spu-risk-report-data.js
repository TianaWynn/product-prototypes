/* 检测报告样例，按检测提示词 v3 的报告格式（##### 一、AI水印 → 检测结论 → 详细分析 / 具体检测内容）。
   检测结论仅允许「已检出 / 存疑 / 未检出」，存疑条目在名称后标注（存疑），不再出现评分数字。 */
window.spuRiskFullReports = {
  PLS_33AC: {
    summary: "该图为一款黑色 + 藤编翻斗鞋柜的产品营销图，包含英文促销文案“4 Flip Drawer Design”“Efficiently hide your messy pile of shoes”、桌面摆件（闹钟、日历、花瓶、手提包）、绿植，以及右侧圆形对比插图中的“VS”徽章、“Messy shoe rack”标注与皱眉表情图标。四类均未检出：未发现 AI 水印、品牌商标、受保护 IP 或 AI 生成人像。",
    analysis: `<h5>一、AI水印</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：全图未发现 AI 生成平台水印、模型 Logo 或合成标记；右下圆形对比插图中的“VS”徽章为常见对比营销图形，不属于 AI 水印。</li>
</ul>
<hr>
<h5>二、商标 / Logo</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：未见可辨识的品牌文字或图形商标；桌面摆件（闹钟、日历、花瓶、手提包）上的文字与图案尺寸较小且偏通用，不足以判定为品牌商标。建议以原图高分辨率再复核画面中的“ROOM 25”、日历与手提包纹样等细节。</li>
</ul>
<hr>
<h5>三、知识产权IP</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：墙面挂画为通用龟背竹抽象植物装饰画，未见卡通、动漫、影视、游戏角色，也无玩具、书籍封面或品牌吉祥物等受保护 IP 形象。</li>
</ul>
<hr>
<h5>四、AI生成的人像</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：画面中无任何人物肖像或面部；右侧圆形插图中的皱眉表情为通用表情图标，并非真实人像或 AI 生成人像。</li>
</ul>`,
    metrics: [
      { level: "ok", label: "AI 水印", value: "未检出" },
      { level: "ok", label: "商标 / Logo", value: "未检出" },
      { level: "ok", label: "知识产权 IP", value: "未检出" },
      { level: "ok", label: "AI 生成人像", value: "未检出" }
    ]
  },
  PHO_33KJ: {
    summary: "图像中推车上放置的清洁喷雾罐及瓶装用品表面可见明显的品牌商标与标识，包括 <strong>Turtle Wax（龟牌）</strong> 等品牌 Logo 和文字；未检出 AI 水印、知识产权 IP 或 AI 生成人像。",
    analysis: `<h5>一、AI水印</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：全图未发现 Midjourney、DALL-E、Adobe Firefly 等 AI 生成平台的水印、模型 Logo、合成标记或伪文字，商品瓶身与推车上的文字均为实拍印刷文字。</li>
</ul>
<hr>
<h5>二、商标 / Logo</h5>
<ul>
<li><strong>检测结论</strong>：已检出</li>
<li><strong>具体检测内容</strong>：
<ol>
<li><strong>Turtle Wax（龟牌）</strong>：位于画面中央金属网格推车上层的喷雾罐，瓶身标签正面可见清晰的“Turtle Wax”品牌文字与图形 Logo。</li>
<li><strong>Turtle Wax（龟牌）</strong>：位于推车下层摆放的瓶装清洁剂，瓶身标签同样可见品牌文字与品牌配色标识。</li>
</ol>
</li>
</ul>
<hr>
<h5>三、知识产权IP</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：画面中未发现卡通、动漫、影视、游戏角色，也无品牌吉祥物、玩具、书籍封面或艺术作品；清洁用品包装上的图案为通用功能型设计，不构成受保护 IP 形象。</li>
</ul>
<hr>
<h5>四、AI生成的人像</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：画面中无人物出镜，也未发现 AI 生成、合成或换脸的人脸与肖像。</li>
</ul>`,
    metrics: [
      { level: "ok", label: "AI 水印", value: "未检出" },
      { level: "hit", label: "商标 / Logo", value: "已检出" },
      { level: "ok", label: "知识产权 IP", value: "未检出" },
      { level: "ok", label: "AI 生成人像", value: "未检出" }
    ]
  },
  PHK_35FG: {
    summary: "该图为电动升降桌的宣传图，画面叠加德文促销文案。桌面可见 <strong>Nintendo Switch 游戏主机</strong>（蓝 / 红 Joy-Con 手柄）构成知识产权层面的风险点；地面另放置一幅现代女性肖像装饰画（存疑）；未检出 AI 水印、商标 Logo 或 AI 生成人像。",
    analysis: `<h5>一、AI水印</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：全图及底部细节特写区域均未发现可见的AI平台水印、模型Logo、生成标记或合成提示文字。</li>
</ul>
<hr>
<h5>二、商标 / Logo</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：画面中的各类电子设备与办公配件（包括双显示器、平板电脑、键盘、鼠标、游戏主机、头戴式耳机及升降控制器）均进行了去标化处理或未展现可见的品牌商标文字与图形Logo，全图未检测到明确的商标或服务标志。</li>
</ul>
<hr>
<h5>三、知识产权IP</h5>
<ul>
<li><strong>检测结论</strong>：已检出</li>
<li><strong>具体检测内容</strong>：
<ol>
<li><strong>Nintendo Switch（任天堂 Switch 游戏机外观）</strong>：位于升降桌桌面右侧边缘。设备呈现极具辨识度的左蓝右红（Neon Blue / Neon Red）经典分体式Joy-Con手柄搭配黑色主机底座，其整体造型、按键结构及撞色装潢设计与任天堂（Nintendo）Switch游戏主机高度一致，具有显著的专有产品外观与设计辨识度，存在外观设计专利或版权相关知识产权风险。</li>
<li><strong>现代女性肖像装饰画（存疑）</strong>：位于画面右下角地面木箱上方相框内。画面表现为几何色块与波点服饰构成的现代插画女性侧脸肖像，可能属于受著作权保护的独立艺术家美术作品；但因尺寸较小且缺乏更多识别信息，具体画作名称及版权归属无法确认。</li>
</ol>
</li>
</ul>
<p class="spu-risk-report-note"><em>（注：装饰画旁放置的断臂维纳斯石膏像属于已进入公有领域（Public Domain）的古典艺术形象，不属于商业侵权IP。）</em></p>
<hr>
<h5>四、AI生成的人像</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：画面场景为纯商品与家居陈列展示，未出现真实人类肖像或面部（仅右下角存在二维抽象艺术插画人物及古典雕像），未检出AI生成、合成或Deepfake的真实人类人像。</li>
</ul>`,
    metrics: [
      { level: "ok", label: "AI 水印", value: "未检出" },
      { level: "ok", label: "商标 / Logo", value: "未检出" },
      { level: "hit", label: "知识产权 IP", value: "已检出" },
      { level: "ok", label: "AI 生成人像", value: "未检出" }
    ]
  },
  NEW_01: {
    summary: "该图为多层置物架 / 书架场景合成图。未检出 AI 水印与 AI 生成人像；商标 / Logo 已检出 <strong>Marshall（马歇尔）</strong>、<strong>HP（惠普）</strong>、<strong>Kinfolk</strong>；知识产权 IP 已检出 <strong>M.C. ESCHER</strong> 作品集、《Kinfolk》杂志、Marshall 音箱外观设计、墙面极简线条画及多本出版物。",
    analysis: `<h5>一、AI水印</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：全图未发现各大AI生成平台（如Midjourney、DALL-E、Adobe Firefly等）的水印、Logo、合成标记或数字隐形水印的可见标识。</li>
</ul>
<hr>
<h5>二、商标 / Logo</h5>
<ul>
<li><strong>检测结论</strong>：已检出</li>
<li><strong>具体检测内容</strong>：
<ol>
<li><strong>Marshall（马歇尔）</strong>：位于中间置物架第2层，音箱正前方有清晰的“Marshall”经典手写花体文字商标。</li>
<li><strong>HP（惠普）</strong>：位于右侧置物架第3层的白色一体式打印机中央，面板上带有惠普经典的深色圆形“hp”斜体字母Logo。</li>
<li><strong>Kinfolk</strong>：位于中间置物架第4层展示的杂志封面，明确印有生活方式品牌/刊物商标“KINFOLK”。</li>
</ol>
</li>
</ul>
<hr>
<h5>三、知识产权IP</h5>
<ul>
<li><strong>检测结论</strong>：已检出</li>
<li><strong>具体检测内容</strong>：
<ol>
<li><strong>M.C. Escher（埃舍尔）作品集</strong>：位于中间置物架第1层绿色书脊上，印有“M.C. ESCHER”，指向荷兰著名版画大师莫里茨·科内利斯·埃舍尔（M.C. Escher）及其版权出版物。</li>
<li><strong>《Kinfolk》杂志</strong>：位于中间置物架第4层摆放的刊物，属于受版权与商标保护的知名独立刊物《Kinfolk》。</li>
<li><strong>Marshall 音箱工业外观设计</strong>：位于中层架子上的音响，保留了Marshall极为标志性的复古编织网面、外框线条与金属铭牌布局。</li>
<li><strong>墙面极简线条画（Line Art）</strong>：位于右侧墙面挂画，为马蒂斯/毕加索风格的极简人脸与身体线条装饰画，通常为图库素材或原创版权艺术作品。</li>
<li><strong>其它出版物书籍</strong>：中间最下层《Art in the After-Culture》（Sleek/书籍出版物）、《Japanese Paper》；右侧架子第4层“Proust”（普鲁斯特相关书籍）、“Stephen Marino”等出版物书脊。</li>
</ol>
</li>
</ul>
<hr>
<h5>四、AI生成的人像</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：图像中无真实人类出镜，亦无写实风格的AI人脸/肖像。仅在右侧墙上存在极简抽象人脸线条挂画，以及《Kinfolk》杂志封面上极小尺寸的人物局部摄影，不存在可识别的AI生成或合成人像主体。</li>
</ul>`,
    metrics: [
      { level: "ok", label: "AI 水印", value: "未检出" },
      { level: "hit", label: "商标 / Logo", value: "已检出" },
      { level: "hit", label: "知识产权 IP", value: "已检出" },
      { level: "ok", label: "AI 生成人像", value: "未检出" }
    ]
  },
  NEW_02: {
    summary: "该图为卧室床头柜场景图。未检出 AI 水印与 AI 生成人像；商标 / Logo 已检出 <strong>“TADAO ANDO”（安藤忠雄）</strong>，另有 <strong>Apple iOS MagSafe 充电动画 UI</strong>、<strong>Apple Watch</strong> 两条存疑；知识产权 IP 已检出 <strong>KAWS “Companion”</strong> 玩偶，另有潮玩盲盒公仔、小熊摆件两条存疑。",
    analysis: `<h5>一、AI水印</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：图像中无“AI生成”、“Generated with AI”、Midjourney、DALL-E 等平台水印或模型合成Logo。</li>
</ul>
<hr>
<h5>二、商标 / Logo</h5>
<ul>
<li><strong>检测结论</strong>：已检出</li>
<li><strong>具体检测内容</strong>：
<ol>
<li><strong>TADAO ANDO（安藤忠雄）</strong>：位于床头搁板左侧叠放的书籍上，明确印有“TADAO ANDO”，为知名建筑大师画册（常见为 TASCHEN 出版社版本），涉及出版物与姓名标识。</li>
<li><strong>Apple iOS MagSafe 充电动画 UI（存疑）</strong>：位于中间层放置的手机与平板屏幕上，显示出与 Apple iOS（MagSafe 充电动画）极其相似的环形充电 UI；因仅为屏幕局部且尺寸较小，无法完全确认。</li>
<li><strong>Apple Watch（存疑）</strong>：位于充电底座旁的智能手表，外观疑似 Apple Watch，充电底座疑似第三方三合一无线充电器设计；因尺寸较小且角度有限，无法确认。</li>
</ol>
</li>
</ul>
<p class="spu-risk-report-note"><em>（注：右侧圆形放大图及插座本体为美标内置式插座，含 2 个 AC 插孔与 2 个 USB-A 接口，无明显品牌商标，属于通用电气配件。）</em></p>
<hr>
<h5>三、知识产权IP</h5>
<ul>
<li><strong>检测结论</strong>：已检出</li>
<li><strong>具体检测内容</strong>：
<ol>
<li><strong>KAWS Companion 玩偶</strong>：位于床头右侧收纳格内左侧灰色摆件。标志性的双“X”眼睛、骷髅交叉骨耳朵及手套身体造型，为知名艺术家 Brian Donnelly（KAWS）的经典代表作 KAWS "Companion"。</li>
<li><strong>潮玩盲盒公仔（存疑）</strong>：位于床头右侧收纳格内右侧（KAWS 旁）。戴头盔/兜帽的大眼男孩/Q版人偶，呈现典型泡泡玛特（POP MART）盲盒公仔风格，特征疑似 Dimoo 系列（太空/探索主题）、Molly 或其他设计师潮玩公仔，因细节有限无法确认具体 IP。</li>
<li><strong>小熊摆件（存疑）</strong>：位于床头左侧收纳格左右两侧的小熊/小动物立体雕塑（棕色与米白色各一），具装饰性公仔特征，是否对应特定 IP 无法确认。</li>
</ol>
</li>
</ul>
<hr>
<h5>四、AI生成的人像</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：画面中完全无真人、合成人像或面部特征，仅有卡通潮玩手办。</li>
</ul>`,
    metrics: [
      { level: "ok", label: "AI 水印", value: "未检出" },
      { level: "hit", label: "商标 / Logo", value: "已检出" },
      { level: "hit", label: "知识产权 IP", value: "已检出" },
      { level: "ok", label: "AI 生成人像", value: "未检出" }
    ]
  },
  NEW_03: {
    summary: "该图为含局部特写的主图 + 细节图排版。未检出 AI 水印；商标 / Logo 已检出 <strong>Marshall</strong>、<strong>Beats by Dre</strong>、<strong>KINFOLK</strong>；知识产权 IP 已检出 <strong>M.C. ESCHER</strong> 画册、多本出版物及 Marshall 音箱、Beats 耳机外观设计；AI 生成人像存疑（杂志封面极简人像与相框内微缩人物半身照）。",
    analysis: `<h5>一、AI水印</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：全图未检测到可见的 AI 水印、模型标识、平台标记或合成特征水印。</li>
</ul>
<hr>
<h5>二、商标 / Logo</h5>
<ul>
<li><strong>检测结论</strong>：已检出</li>
<li><strong>具体检测内容</strong>：
<ol>
<li><strong>Marshall（马歇尔）</strong>：位于主货架第2层复古音箱正面，网罩正中央带有极具辨识度的经典手写体英文花体“Marshall”金属徽标（主图及右上角特写均可见）。</li>
<li><strong>Beats by Dre（Beats / 苹果旗下音频品牌）</strong>：位于置于 Marshall 音箱上方的白色头戴式耳机耳罩外侧（主图及右上角特写），带有清晰的圆形及小写字母“b”图形商标。</li>
<li><strong>KINFOLK（生活方式杂志）</strong>：位于左上角特写、主书架各层及右下角展示的杂志封面，带有知名生活方式季刊杂志《KINFOLK》的经典全大写无衬线字体排版及品牌标识。</li>
</ol>
</li>
</ul>
<hr>
<h5>三、知识产权IP</h5>
<ul>
<li><strong>检测结论</strong>：已检出</li>
<li><strong>具体检测内容</strong>：
<ol>
<li><strong>M.C. ESCHER（M.C. 埃舍尔艺术画册）</strong>：位于顶层书架平放的绿色封面书籍（主图及右上角特写），书脊标有知名荷兰错觉版画大师“M.C. ESCHER”（莫里茨·科内利斯·埃舍尔）姓名，为典型的艺术家专著/画册版权作品。</li>
<li><strong>《The Creative Act: A Way of Being》</strong>：位于左下角展示框及底层书架立放书籍，作者 Rick Rubin，知名音乐制作人出版的书籍。</li>
<li><strong>《Art in the After Culture》</strong>：位于底层书架立放书籍，作者 Ben Davis，当代艺术评论专著。</li>
<li><strong>《'Art'》</strong>：位于底层书架立放书籍，作者 Yasmina Reza，法国知名剧作家雅斯米娜·雷札的戏剧剧本。</li>
<li><strong>《Japanese Paper》</strong>：位于底层书架立放书籍，作者 Carl-Evert Jonsson。</li>
<li><strong>Marshall 音箱外观</strong>：经典复古吉他音箱网布与旋钮造型外观设计。</li>
<li><strong>Beats 头戴式耳机外观</strong>：Beats Solo / Studio 系列耳机的经典外形设计。</li>
</ol>
</li>
</ul>
<hr>
<h5>四、AI生成的人像</h5>
<ul>
<li><strong>检测结论</strong>：存疑</li>
<li><strong>具体检测内容</strong>：
<ol>
<li><strong>《KINFOLK》杂志封面人像（存疑）</strong>：位于书架杂志封面，为极简风格的人像面部/半身轮廓（艺术插画/人像摄影）；尺寸极小、分辨率低，无法辨别是否为特定自然人肖像或 AI 生成人脸。</li>
<li><strong>相框内微缩人物半身照（存疑）</strong>：位于中间层小型相框内；尺寸极小、分辨率低，属 3D 渲染/电商合成场景的装饰道具，无法确认为特定自然人肖像或 Deepfake 生成人脸。</li>
</ol>
</li>
</ul>`,
    metrics: [
      { level: "ok", label: "AI 水印", value: "未检出" },
      { level: "hit", label: "商标 / Logo", value: "已检出" },
      { level: "hit", label: "知识产权 IP", value: "已检出" },
      { level: "warn", label: "AI 生成人像", value: "存疑" }
    ]
  },
  NEW_04: {
    summary: "该图为 “Before / After” 电商对比排版的书架陈列图。未检出 AI 水印与 AI 生成人像；商标 / Logo 已检出 <strong>Beats by Dr. Dre</strong>、<strong>Marshall</strong>、<strong>KINFOLK</strong>、<strong>SAGMEISTER（施德明）</strong>；知识产权 IP 已检出 <strong>M.C. ESCHER</strong> 画册及多本出版物，相框与座钟设计存疑。",
    analysis: `<h5>一、AI水印</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：图像整体为电商对比图排版（“Before”与“After”），全图各角落及边缘未检测到任何 Midjourney、DALL-E、Stable Diffusion 等常见生成平台的文字标识、色块水印或模型特征签名。</li>
</ul>
<hr>
<h5>二、商标 / Logo</h5>
<ul>
<li><strong>检测结论</strong>：已检出</li>
<li><strong>具体检测内容</strong>：
<ol>
<li><strong>Beats by Dr. Dre（苹果公司旗下音频品牌）</strong>：位于右图置物架第2层（从上往下）白色头戴式耳机外壳，圆环内含小写字母“b”的经典图形商标。</li>
<li><strong>Marshall（马歇尔）</strong>：位于右图置物架第2层耳机下方放置的复古音箱，金属/编织网罩正前方具有极具辨识度的“Marshall”手写斜体文字商标及经典网罩设计（型号疑似 Acton 或 Stanmore 系列）。</li>
<li><strong>KINFOLK（生活方式与独立杂志品牌）</strong>：位于右图置物架第4层，杂志封面上方醒目印刷有全大写无衬线英文字样“KINFOLK”。</li>
<li><strong>SAGMEISTER（施德明）</strong>：位于左图（Before）凌乱桌面靠上方的黑色精装书书脊/封皮，印有大写粗体字母“SAGMEISTER”，对应国际著名平面设计大师 Stefan Sagmeister（施德明）的个人工作室及作品集品牌。</li>
</ol>
</li>
</ul>
<hr>
<h5>三、知识产权IP</h5>
<ul>
<li><strong>检测结论</strong>：已检出</li>
<li><strong>具体检测内容</strong>：
<ol>
<li><strong>《M.C. ESCHER》（埃舍尔作品集）</strong>：位于右图顶层（第1层）摆放的绿色精装书，书脊文字显示为“M.C. ESCHER”，为荷兰著名错觉版画大师埃舍尔（Maurits Cornelis Escher）的生平画册/艺术集（通常由 Taschen 等出版社出版）。</li>
<li><strong>《The Creative Act: A Way of Being》</strong>：位于右图底层最左侧白色书脊，书脊可见书名及作者名“Rick Rubin”，为著名音乐制作人 Rick Rubin 出版的畅销版权图书。</li>
<li><strong>《Art in the After-Culture》</strong>：位于右图底层左数第二本浅色书脊，书脊清晰标示“ART IN THE AFTER-CULTURE”，作者“BEN DAVIS”（Haymarket Books 出版）。</li>
<li><strong>《JAPANESE PAPER FOR DIGITAL PRINTING PHOTOGRAVURE》</strong>：位于底层右侧两本关于日本手工纸与数码版画印刷的专著。</li>
<li><strong>相框与钟表设计（存疑）</strong>：位于第3层的小型木质相框与水滴形木质座钟，属于常见商用家居装饰物，存在外观设计专利特征但无法确认对应具体知名 IP。</li>
</ol>
</li>
</ul>
<hr>
<h5>四、AI生成的人像</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：第3层相框内有一张极小尺寸的人物照片贴图，分辨率过低，为典型的三维室内渲染场景（CGI 3D Mockup）所用的无版权或占位素材，非特写肖像；第4层 Kinfolk 杂志封面包含插画/摄影人物局部（黄色衣服人物躯干），属于既定印刷品的缩略表现，并非由 AI 针对真人面部深度伪造或合成的人像；全图无任何可被识别为真人或 Deepfake 的人类面部生成肖像。</li>
</ul>`,
    metrics: [
      { level: "ok", label: "AI 水印", value: "未检出" },
      { level: "hit", label: "商标 / Logo", value: "已检出" },
      { level: "hit", label: "知识产权 IP", value: "已检出" },
      { level: "ok", label: "AI 生成人像", value: "未检出" }
    ]
  },
  NEW_05: {
    summary: "该图为书架陈列静物图。未检出 AI 水印与 AI 生成人像；商标 / Logo 已检出 <strong>Marshall</strong>、<strong>Beats by Dre</strong>、<strong>KINFOLK</strong>；知识产权 IP 已检出 <strong>M.C. ESCHER</strong> 画集、《KINFOLK》期刊、《Art in the After Culture》及 Marshall 音箱、Beats 耳机外观设计。",
    analysis: `<h5>一、AI水印</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：图像中无可见的“AI生成”文字、AI生成平台水印（如 DALL-E、Midjourney 水印）、Logo 或合成隐形标记。</li>
</ul>
<hr>
<h5>二、商标 / Logo</h5>
<ul>
<li><strong>检测结论</strong>：已检出</li>
<li><strong>具体检测内容</strong>：
<ol>
<li><strong>Marshall（马歇尔）</strong>：位于书架第2层的黑色复古蓝牙音箱正中央，带有清晰且极具辨识度的金色草书手写体英文字标“Marshall”金属铭牌 Logo。</li>
<li><strong>Beats by Dre（Beats 耳机）</strong>：位于第2层放置在 Marshall 音箱上方的白色头戴式耳机，耳罩外侧中央可见标志性的小写字母“b”圆形商标 Logo。</li>
<li><strong>KINFOLK</strong>：位于书架第4层平放及立放的杂志封面与书脊，清晰可见大写衬线英文字标“KINFOLK”（全球知名生活方式杂志品牌）。</li>
</ol>
</li>
</ul>
<hr>
<h5>三、知识产权IP</h5>
<ul>
<li><strong>检测结论</strong>：已检出</li>
<li><strong>具体检测内容</strong>：
<ol>
<li><strong>M.C. ESCHER（埃舍尔画集）</strong>：位于顶层绿色书脊书籍，为荷兰著名错觉版画艺术家埃舍尔（Maurits Cornelis Escher）的画集/艺术作品集出版物。</li>
<li><strong>KINFOLK 杂志</strong>：位于书架第4层，受版权保护的期刊刊物及其封面版面设计。</li>
<li><strong>《Art in the After Culture》</strong>：位于底层书脊，Ben Davis 所著出版书籍。</li>
<li><strong>Marshall 音箱外观</strong>：经典的复古荔枝皮纹路箱体、编织网罩与金属边框设计，具有极高辨识度的商业外观与外观专利特征。</li>
<li><strong>Beats 头戴式耳机外观</strong>：Beats Solo/Studio 系列经典的流线型头梁与圆形耳壳外观。</li>
</ol>
</li>
</ul>
<hr>
<h5>四、AI生成的人像</h5>
<ul>
<li><strong>检测结论</strong>：未检出</li>
<li><strong>详细分析</strong>：图像中未出现真实人类肖像或面部，仅在书架第4层杂志封面上出现模糊的艺术摄影模特轮廓（无清晰面部），不属于 AI 生成人像风险。</li>
</ul>`,
    metrics: [
      { level: "ok", label: "AI 水印", value: "未检出" },
      { level: "hit", label: "商标 / Logo", value: "已检出" },
      { level: "hit", label: "知识产权 IP", value: "已检出" },
      { level: "ok", label: "AI 生成人像", value: "未检出" }
    ]
  },
  SUS_01: {
    summary: "该图为深木色电视柜场景图（电视、机顶盒、相框、绿植、地毯）。四类目标均未达到确认标准，但都发现无法确认的存疑内容：AI 水印存疑（墙面浅色小字）、商标 / Logo 存疑（机顶盒正面小字）、知识产权 IP 存疑（电视屏幕风景画面）、AI 生成人像存疑（相框内人物照片）。整体按存疑风险处理，不自动改图，建议用高清原图人工核对。",
    analysis: `<h5>一、AI水印</h5>
<ul>
<li><strong>检测结论</strong>：存疑</li>
<li><strong>具体检测内容</strong>：
<ol>
<li><strong>墙面浅色小字痕迹（存疑）</strong>：位于画面右上角、电视上方的墙面区域，有一处极淡的浅色小字或标记，受图片压缩影响无法辨认字符，不能确认是否为 AI 平台水印或合成标记。</li>
</ol>
</li>
</ul>
<hr>
<h5>二、商标 / Logo</h5>
<ul>
<li><strong>检测结论</strong>：存疑</li>
<li><strong>具体检测内容</strong>：
<ol>
<li><strong>机顶盒正面小字（存疑）</strong>：位于电视下方开放格内的白色机顶盒正面右侧，有一行极小的深色印刷文字与圆形标识，尺寸过小且模糊，无法确认品牌。</li>
</ol>
</li>
</ul>
<hr>
<h5>三、知识产权IP</h5>
<ul>
<li><strong>检测结论</strong>：存疑</li>
<li><strong>具体检测内容</strong>：
<ol>
<li><strong>电视屏幕内风景画面（存疑）</strong>：位于画面中央电视屏幕，显示雪山与湖泊的风景画面，无法确认其为通用素材还是受版权保护的摄影 / 影视作品。</li>
</ol>
</li>
</ul>
<hr>
<h5>四、AI生成的人像</h5>
<ul>
<li><strong>检测结论</strong>：存疑</li>
<li><strong>具体检测内容</strong>：
<ol>
<li><strong>相框内人物照片（存疑）</strong>：位于电视柜台面右侧的小相框内，可见模糊的人物轮廓，面部细节不足，无法确认是否由 AI 生成或合成。</li>
</ol>
</li>
</ul>`,
    metrics: [
      { level: "warn", label: "AI 水印", value: "存疑" },
      { level: "warn", label: "商标 / Logo", value: "存疑" },
      { level: "warn", label: "知识产权 IP", value: "存疑" },
      { level: "warn", label: "AI 生成人像", value: "存疑" }
    ]
  }
};
