const WECHAT_ID = '15706568545'; // 用户确认用于公开接单的微信号。
const projects = {
 insects:{title:'虫间 · 昆虫观察日记',tag:'三维演示 / 个人探索',image:'assets/insects-detail.webp',intro:'把昆虫观察做成可以旋转、切换视角的交互网页，让细节有机会被看见。',problem:'静态图片不容易呈现不同方向的结构，也不方便把观察与记录放在一起。',delivery:'网页三维示意、视角切换、部件标注，以及日记与照片入口。',boundary:'与 AI 协作完成的个人展示项目；三维内容为科普示意，不能替代真实标本与专业鉴定。',url:'https://chongjian-insect-diary.netlify.app/',link:'打开虫间网页'},
 atlas:{title:'田野图鉴',tag:'农业 / 三维交互',image:'assets/field-atlas-detail.webp',intro:'把熟悉的农机设备变成可以从多个角度观察的图鉴，探索更直观的农业知识表达。',problem:'农机照片难以展示内部关系与结构，需要更灵活的观察方式。',delivery:'机型筛选、多视角观察与结构演示入口。',boundary:'与 AI 协作完成。部分机型为待核对的三维示意，不作为工业精确模型或官方授权资料。',url:'https://tianye-field-atlas.netlify.app/',link:'打开田野图鉴'},
 npk:{title:'水稻氮磷钾投入量核算器',tag:'实用工具 / 农业核算',image:'assets/npk-detail.webp',intro:'把一季不同阶段、不同肥料的投入，统一换算为氮、磷、钾投入量，先算清楚，再讨论方案。',problem:'底肥、分蘖肥和穗肥用的产品不同，单看肥料重量不容易理解全季养分投入。',delivery:'输入用量与养分含量，查看分阶段及全季核算结果。',boundary:'与 AI 协作完成。用于投入量核算，估算参数需要结合当地情况；不自动替代田间判断或生成最终施肥处方。',url:'https://ymuyi20-web.github.io/FDE-/exercises/fde-16week/week-01/side-projects/season-npk-calculator/',link:'打开核算网页'},
 physics:{title:'让滑轮组的原理动起来',tag:'三维动画 / 物理科普',video:'assets/physics.mp4',intro:'用三维滑轮组、受力标注、公式和字幕，探索如何把抽象物理知识讲得更直观。',problem:'只读公式，很难建立运动、受力与机械结构之间的联系。',delivery:'66 秒带音轨的物理科普动画，支持在此播放。',boundary:'与 AI 协作的个人演示作品；正式教学使用前应对物理内容作完整审校。'},
 cucumber:{title:'黄瓜长歪，蜜蜂到底背不背锅？',tag:'农业 / 火柴人科普',video:'assets/cucumber.mp4',intro:'用一场田间争论，把“看到现象就下结论”变成跟随证据寻找原因的故事。',problem:'种植现象容易被归因给单一因素，需要说明不同条件，并把推理讲清楚。',delivery:'约 86 秒竖屏成片，包含旁白、字幕和火柴人场景。',boundary:'与 AI 协作制作。角色、田间情节与曲线为机制示意，不是实际温室的现场诊断。'}
};
Object.assign(projects, {
 jingmen:{title:'Welcome to 荆门 · AI 街头影像',tag:'最新作品 / AI视频 / 抖音已发布',video:'assets/jingmen-street.mp4',poster:'assets/jingmen-street-detail.webp',url:'https://v.douyin.com/iar4RhqvxIk/',link:'在抖音观看 ↗',intro:'以荆门街头为场景，把熟悉的城市日常与科幻元素结合，形成一段带有反差感的AI创意影像。',problem:'如何让熟悉的地方产生新鲜感，用城市辨识度与意外元素构成视觉反差。',delivery:'用户提供的最新视频成片，约50秒，960×960方形画面；已发布于抖音账号“重生之我在灵谷宗修仙”。可在本站播放，也可打开用户提供的抖音链接。',boundary:'AI生成的创意画面，非真实拍摄或真实事件记录。发布账号和链接由作者提供，本次未独立核验抖音播放页。'},
 reports:{title:'土壤检测报告，一键生成',tag:'桌面工具 / 工作场景实践',image:'assets/report-workflow.svg',intro:'围绕土壤检测中心的重复填报流程，制作从Excel导入、指标核对到Word与PDF生成的桌面助手。',problem:'手动填写多份报告，容易在样品对应、数值、评价与分页之间反复核对。',delivery:'在AI协作下梳理业务规则并迭代工具：批次导入、指标库、异常定位、人工复核、批量生成和诊断记录。已打包Windows版本；旧系统修订仍需现场确认。',boundary:'封面为流程示意，不是软件界面截图。仅展示工作流，不提供客户数据、企业报告底稿或程序下载。当前导入按既定Excel结构适配，报告生成需要Microsoft Word；人工审核和正式签发不可省略。'},
 miniapp:{title:'洋丰神农慧 · 农业小程序初版',tag:'小程序初版 / 浏览器交互预览',image:'assets/miniapp-detail.webp',intro:'结合农业业务需求，在AI协作下制作小程序初版，并以浏览器版本验证页面、操作和数据组织。',problem:'种植问答、地块信息、农事计划和常用工具分散，希望围绕种植场景集中组织入口。',delivery:'问答、地块管理、农事计划与工具页面；支持按已整理资料查询小麦候选方案。本人参与需求梳理、内容组织和初版制作。',boundary:'所展示为浏览器预览版，不等于微信正式上线。界面不证明已接入真实设备或通过农技审定；未公开内部源码、接口密钥与地块记录。'},
 dashboard:{title:'子陵基地 · 智慧农业大屏',tag:'系统原型 / 基地总览、大田与温室',image:'assets/dashboard-detail.webp',intro:'围绕基地实际管理场景，组织总览、大田监测和温室管理三页系统，把分散的现场信息放进同一套界面。',problem:'场景、设备、采集记录和待办缺少统一组织，展示效果与真实数据也需要清楚区分。',delivery:'在AI协作下制作大屏与本地系统原型，包含设备建档、数据入库与去重、历史查询导出、过期提示和场景筛选。',boundary:'当前封面是设计演示效果图，数值与任务为演示，不代表实时基地状态。真实设备、视频及远程控制尚未完成正式接入，未部署为公网正式服务。'},
 research:{title:'科研 PPT · 让专业信息更直观',tag:'科研插图 / 可编辑PPT',image:'assets/research-som-detail.webp',gallery:[{src:'assets/research-monitoring-detail.webp',caption:'耕地监测场景 · 科技云端版'}],downloads:[{url:'assets/research-som.pptx',label:'下载 SOM 与 N₂O 对比插图 PPT'},{url:'assets/research-monitoring.pptx',label:'下载耕地监测场景 PPT'}],intro:'从“科研ppt制作”项目中选取两类作品：SOM与N₂O排放对比插图，以及耕地监测场景。通过独立素材和原生对象组装，让后续修改更方便。',problem:'专业信息需要在有限版面中说清楚，画面要与研究叙事对应，文字、箭头与素材也要便于修改。',delivery:'在AI协作下制作素材、组织版式并多轮修订。提供实际页面预览和PPT文件；文字、箭头等原生对象可编辑，土壤及场景等位图可独立移动、替换。',boundary:'展示为概念性科研插图，不是实验照片或实测结果；箭头疏密不表示精确减排比例。文件已交付，尚不能称为老师最终验收通过。两份PPT是插图或单页场景，不是整套汇报稿。'}
});
Object.assign(projects,{"yixu": {"title": "衣序 YIXU · 私人衣柜与每日穿搭", "tag": "生活应用 / 在线体验", "image": "assets/yixu-detail.webp", "url": "https://ymuyi20-web.github.io/yixu-wardrobe/", "link": "打开衣序", "intro": "把个人衣柜、每日穿搭和搭配记录组织在一个可以直接使用的网页里，为手机和电脑设计。", "problem": "衣服不少，但搭配、记录与查找分散，希望从已有单品里找到更合适的日常组合。", "delivery": "示例衣物与衣架浏览、照片上传及人工分类、规则搭配推荐、收藏、穿搭记录、偏好反馈，以及备份导出恢复。", "boundary": "与AI协作完成。衣柜数据保存在当前浏览器IndexedDB，不是云端账号衣柜；当前没有自动识别、自动抠图或本人试穿。衣架是网页动效，不是真实三维衣物。"}, "fieldaccount": {"title": "农户单季成本收益账本 · 大田版", "tag": "实用工具 / 大田种植", "image": "assets/field-account-detail.webp", "url": "demos/field-account.html", "link": "体验大田账本", "intro": "从一季作物每天做了什么、花了多少钱、卖了多少钱开始，形成清楚的成本与收益记录。", "problem": "种子、肥料、农药、机械和人工支出分散，收获后难以回看每亩成本和收益。", "delivery": "作物与地区选择、农事操作录入、分类成本看板、农事时间轴，以及总成本、收入、利润和每亩利润汇总。", "boundary": "FDE学习中的可运行原型，与AI协作完成。记录保存在当前浏览器本地，不提供多人同步；清除浏览器数据前应先导出备份。收益计算依赖录入完整性，不代表未来利润承诺。"}, "economicaccount": {"title": "农户单季成本收益账本 · 经济作物版", "tag": "实用工具 / 经济作物", "image": "assets/economic-account-detail.webp", "url": "demos/economic-account.html", "link": "体验经济作物账本", "intro": "面向蔬菜、果树与设施种植，把一天的多项农事操作和多次采收销售记录在同一份账本里。", "problem": "经济作物一天可能发生施肥、植保、灌溉、采收和销售等多项操作，逐条反复填写不方便。", "delivery": "同日多操作批量录入、从整地到采收销售的记录、分类汇总与单季成本收益核算。", "boundary": "FDE学习原型，与AI协作完成，数据仅保存在当前浏览器本地。没有云端共享或自动采集，账本核算不替代完整经营核算。"}, "breeding": {"title": "育种基地 · 田间记录与农事管理", "tag": "实用工具 / 育种基地原型", "image": "assets/breeding-detail.webp", "url": "demos/breeding.html", "link": "体验育种田间工具", "intro": "围绕多品种、多播期、多小区的工作场景，把田间录入、操作日志和进度看板连成一个可体验的流程。", "problem": "记录依靠纸本或分散表格，不容易追溯一个试验小区从播种至今的操作与生育进展。", "delivery": "按品种或材料、播期、小区录入操作；查看农事日志；同步生育期时更新小区进度看板，支持批量小区。", "boundary": "基于工作流假设制作的FDE原型，与AI协作完成；不是正式育种管理平台，也没有完成真实基地验收。记录保存在当前浏览器，不支持多人同步或后台数据库。"}});

Object.assign(projects.miniapp,{demoVideo:'assets/miniapp-walkthrough.webm',demoCaption:'实际浏览器预览版录屏：提问、演示回复、地块与农事日历。全程演示模式，不调用真实模型。',stage:'小程序初版 / 浏览器预览',scope:'农业问答、地块与农事流程',role:'业务需求梳理、内容组织，与AI协作制作和迭代'});
Object.assign(projects.dashboard,{demoVideo:'assets/dashboard-walkthrough.webm',demoCaption:'实际本地页面录屏：从基地总览切换到温室管理。画面为演示数据，未接入真实设备。',stage:'本地系统原型 / 演示数据',scope:'总览、大田与温室三类场景',role:'场景需求、页面组织，与AI协作实现原型'});
Object.assign(projects.reports,{image:'assets/report-actual-report-ui.webp',stage:'桌面工具 / 本机生成验证',scope:'固定Excel导入、复核、Word与PDF生成',role:'业务规则梳理、异常反馈、与AI协作开发迭代',gallery:[{src:'assets/report-actual-report-analysis.webp',caption:'实际软件的分析与建议页面 · 全部样品为虚构'},{src:'assets/report-actual-report-reviewed.webp',caption:'实际软件中标记复核后的状态 · 展示批次独立保存'},{src:'assets/report-result-preview.webp',caption:'通过原生成程序导出的结果页节选 · 已替换标题并标注展示用途'}],downloads:[{url:'assets/report-demo-result.pdf',label:'查看虚构样品报告节选 PDF'}],boundary:'界面和结果来自实际桌面程序，使用专门创建的虚构样品；公开PDF仅为生成结果页节选，标题与局部排版已整理为展示说明，不是正式检测报告，也不用于农艺建议。未公开客户数据、原始企业模板或程序包。生成Word/PDF仍需要Microsoft Word，正式使用需人工审核。'});
Object.assign(projects.research,{intro:'选取四份科研制图作品：SOM与N₂O右侧对比插图、SOM入土机制图、京津冀农田排放与径流示意，以及耕地监测场景。先制作独立素材，再组装为可继续修改的PPT页面。',boundary:'展示为概念性科研插图，不是实验照片、实测结果或定量结论；排放与径流箭头用于示意，具体机制和适用条件需结合研究核验。文字、箭头等原生对象可编辑，土壤、作物与场景等位图可独立移动或替换。四份文件均为单页插图或场景，不是整套汇报稿。'});
projects.research.gallery.push({src:'assets/research-som-mechanism.webp',caption:'SOM入土与N₂O排放 · 科研质感机制示意'},{src:'assets/research-farmland-runoff.webp',caption:'京津冀农田 · 温室气体排放与面源径流示意'});
projects.research.downloads.push({url:'assets/research-som-mechanism.pptx',label:'下载 SOM入土机制图 PPT'},{url:'assets/research-farmland-runoff.pptx',label:'下载 京津冀农田排放与径流 PPT'});
projects.research.intro='五份科研制图案例，覆盖SOM与N₂O对比、碳氮固持机制、农田排放与径流、耕地监测场景。SOM对比插图使用本次提供的更新版，碳氮机制案例提供两页配文整合版。';
projects.research.boundary='科研插图与流程示意，不是实验照片或定量结果；箭头和排放比较需结合具体研究条件理解。PPT包含原生文字、箭头及可独立替换的位图，部分图像不支持内部逐元素编辑。下载内容为单页作品或两页机制图整合案例，并非整套汇报。';
projects.research.gallery.push({src:'assets/research-carbon-nitrogen.webp',caption:'碳氮固持机制图 · 独立插图页'},{src:'assets/research-carbon-nitrogen-layout.webp',caption:'机制图配文整合版 v3 · 整页排版'});
projects.research.downloads.push({url:'assets/research-carbon-nitrogen-v3.pptx',label:'下载 碳氮机制图配文整合版 v3（两页）'});
projects.qianjiang={"title": "Welcome to 潜江 · AI 城市影像", "tag": "城市系列 / AI视频", "video": "assets/qianjiang.mp4", "poster": "assets/qianjiang-poster.webp", "intro": "以潜江站、龙虾与城市街景为元素，制作带有奇幻反差的城市短片。", "problem": "通过地方辨识度与意外元素，让熟悉的城市日常产生新鲜感。", "delivery": "约50秒方形成片，城市地标、地方表达与AI创意角色结合。", "boundary": "AI创意画面，非真实拍摄或真实事件记录。"};
projects.wuhan={"title": "Welcome to 武汉 · AI 城市影像", "tag": "城市系列 / AI视频", "video": "assets/wuhan.mp4", "poster": "assets/wuhan-poster.webp", "intro": "把武汉街头、过早与地方表达，组织成一段富有反差感的AI城市影像。", "problem": "通过地方辨识度与意外元素，让熟悉的城市日常产生新鲜感。", "delivery": "约50秒竖屏成片，包含街头场景、创意角色和字幕。", "boundary": "AI创意画面，非真实拍摄或真实事件记录。"};
projects.rice={"title": "水稻的一生 · 农业科普视频", "tag": "农业科普 / 视频", "video": "assets/rice.mp4", "poster": "assets/rice-poster.webp", "intro": "从一碗米饭出发，跟随稻种的成长认识水稻的一生。", "problem": "让农业生长过程更容易被理解和记住。", "delivery": "约3分03秒竖屏科普成片，结合插画、角色、字幕与解说。", "boundary": "使用插画与动画表达农业知识，非实际生长过程的连续实拍记录。"};
Object.assign(projects, {
  "ziling-3d": {
    "title": "子陵基地 · 三维布局预览",
    "tag": "三维交互",
    "image": "assets/ziling-3d-detail.webp",
    "intro": "把试验地块、温室和办公区放进同一个可探索的三维场景。",
    "problem": "平面图需要配合航拍和现场照片才能说明各区域的空间关系。",
    "delivery": "依据航拍与现场照片建立基地模型，支持全场总览、常用视角与机器人漫游。",
    "boundary": "用于空间布局展示。",
    "url": "https://ymuyi20-web.github.io/ziling-base-3d/",
    "link": "体验基地 3D"
  },
  "smart-hall": {
    "title": "智慧农业大厅 · 三维导览",
    "tag": "三维交互",
    "image": "assets/smart-hall-detail.webp",
    "intro": "在三维空间里预览展柜、展墙和参观动线。",
    "problem": "在布展前，向参观者和项目团队展示设备摆放与空间关系。",
    "delivery": "提供鸟瞰、入口漫游、自动导览和五类展柜近景。",
    "boundary": "展示为线上三维预览。",
    "url": "https://ymuyi20-web.github.io/smart-agriculture-hall/",
    "link": "体验展厅导览"
  },
  "soil-hall": {
    "title": "土壤肥料研究展示馆 · 三维建模",
    "tag": "三维交互",
    "image": "assets/soil-hall-detail.webp",
    "intro": "把土壤沙盘、样品展柜和展板组织成可导览的空间。",
    "problem": "把展项内容和空间布局放在一起，让人看清进馆后能看到什么。",
    "delivery": "V7 导览包含入口、土壤沙盘、样品展柜、展板阅读与机器人视角。本页提供模型鸟瞰预览。",
    "boundary": "画面取自 V7 三维模型。"
  },
  "field-report": {
    "title": "东南大区 · 农化日报工具",
    "tag": "业务工具 / 在线演示",
    "image": "assets/field-report-detail.webp",
    "intro": "把日报填报、工作台账和汇总简报接成一条流程。",
    "problem": "微信群里的工作记录分散，整理成台账和汇总材料时需要重复录入。",
    "delivery": "支持填写日报、查阅台账、生成汇总简报与导出。",
    "boundary": "试填内容保存在当前浏览器。封面采用空白填报界面。",
    "url": "https://ymuyi20-web.github.io/southeast-field-report-demo/",
    "link": "体验日报工具"
  }
});
const projectDialog=document.querySelector('#project-dialog');
const contactDialog=document.querySelector('#contact-dialog');
function showDialog(dialog){dialog.showModal();document.body.classList.add('modal-open');}
document.querySelectorAll('dialog').forEach(dialog=>{
 dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 dialog.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))document.body.classList.remove('modal-open');dialog.querySelectorAll('video').forEach(v=>v.pause());});
});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('[data-filter]').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
 document.querySelectorAll('[data-category]').forEach(card=>{card.hidden=button.dataset.filter==='featured'?card.dataset.featured!=='true':button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter;});
}));
function openProject(key){
 const p=projects[key];if(!p)return;
 const media=p.video?`<video class="dialog-video" controls playsinline preload="none" ${p.poster?`poster="${p.poster}"`:``} src="${p.video}"></video>`:`<a href="${p.image}" target="_blank" rel="noopener noreferrer" aria-label="打开作品清晰大图"><img class="dialog-cover" src="${p.image}" alt="${p.title}实际作品画面" decoding="async"></a><p class="image-zoom-hint">点击图片可打开清晰大图</p>`;
 const demo=p.demoVideo?`<section class="case-demo"><h3>看看实际操作</h3><video class="case-demo-video ${key==='miniapp'?'portrait-demo':''}" controls playsinline preload="none" poster="${p.image}" src="${p.demoVideo}"></video><p>${p.demoCaption}</p></section>`:'';
 const facts=p.stage?`<dl class="case-facts"><div><dt>当前状态</dt><dd>${p.stage}</dd></div><div><dt>围绕什么做</dt><dd>${p.scope}</dd></div><div><dt>我的参与</dt><dd>${p.role}</dd></div></dl>`:'';
 const gallery=(p.gallery||[]).length?`<details class="case-more"><summary>查看${(p.gallery||[]).length}张过程与结果画面</summary>${p.gallery.map(g=>`<figure class="detail-gallery"><a href="${g.src}" target="_blank" rel="noopener noreferrer" aria-label="打开作品清晰大图"><img class="dialog-cover" src="${g.src}" alt="${g.caption}" decoding="async" loading="lazy"></a><figcaption>${g.caption}</figcaption></figure>`).join('')}</details>`:'';
 document.querySelector('#dialog-content').innerHTML=`<p class="eyebrow">${p.tag}</p><h2 id="dialog-title">${p.title}</h2><div class="dialog-actions">${p.url?`<a class="work-primary" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.link} ↗</a>`:''}${(p.downloads||[]).map(d=>`<a class="download-link" href="${d.url}" target="_blank" rel="noopener noreferrer" ${d.url.endsWith('.pptx')?'download':''}>${d.label} ↓</a>`).join('')}</div><p>${p.intro}</p>${facts}${demo}${media}<div class="detail-grid"><div><h3>从什么问题出发</h3><p>${p.problem}</p></div><div><h3>做成了什么</h3><p>${p.delivery}</p></div></div>${gallery}<p class="detail-boundary">${p.boundary}</p><div class="case-next"><p>你也有类似的想法？</p><button class="primary" data-contact="委托需求" data-service="${p.title}">聊聊类似需求 ↗</button></div>`;
 showDialog(projectDialog);projectDialog.scrollTop=0;
}
const templates={委托需求:'我想完成：\n用途与受众：\n已有素材：\n期望交付形式：\n期望时间与预算：',合作想法:'我正在探索：\n希望一起做：\n我可以提供：\n希望你参与：\n下一步想先聊：'};
document.addEventListener('click',e=>{
 const project=e.target.closest('[data-project]');if(project){openProject(project.dataset.project);return;}
 const button=e.target.closest('[data-contact]');if(!button)return;
 if(projectDialog.open)projectDialog.close();
 const qr=document.querySelector('.wechat-qr');if(qr.dataset.src&&!qr.getAttribute('src'))qr.src=qr.dataset.src;
 const type=button.dataset.contact;
 document.querySelector('#contact-description').textContent=type==='委托需求'?'先说希望解决什么问题。有参考作品或素材，也可以一起发来。':'分享你正在探索的方向，以及我们可以各自贡献什么。';
 let text=templates[type];if(button.dataset.service)text='我关注的方向：'+button.dataset.service+'\n'+text;
 document.querySelector('#brief').value=text;document.querySelector('#copy-status').textContent='';showDialog(contactDialog);
});
if(WECHAT_ID){document.querySelector('#wechat-id').textContent=WECHAT_ID;document.querySelector('#copy-wechat').hidden=false;document.querySelector('#wechat-hint').textContent='添加微信时，欢迎备注“个人站＋需求关键词”。';}
async function copyText(value){try{await navigator.clipboard.writeText(value);document.querySelector('#copy-status').textContent='已复制，可以粘贴到微信。';}catch{document.querySelector('#copy-status').textContent='浏览器未允许复制，请选中文字后手动复制。';}}
document.querySelector('#copy-wechat').addEventListener('click',()=>copyText(WECHAT_ID));document.querySelector('#copy-brief').addEventListener('click',()=>copyText(document.querySelector('#brief').value));
const menu=document.querySelector('.menu-toggle');const nav=document.querySelector('#nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
const category=new URLSearchParams(location.search).get('category');if(category){const b=[...document.querySelectorAll('[data-filter]')].find(b=>b.dataset.filter===category);if(b)b.click();}
const bar=document.querySelector('.mobile-contact-bar');
if(bar&&'IntersectionObserver' in window){const visible=new Set();const observer=new IntersectionObserver(entries=>{entries.forEach(e=>e.isIntersecting?visible.add(e.target.id):visible.delete(e.target.id));bar.hidden=visible.size>0;},{threshold:0});['home','contact'].forEach(id=>{const el=document.getElementById(id);if(el)observer.observe(el);});bar.hidden=false;}

