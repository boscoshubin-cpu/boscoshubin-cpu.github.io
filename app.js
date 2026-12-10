const i18n = {
  zh: {
    name: "书彬 · Bosco",
    subtitle: "业余独立开发者 · 3D 网页小游戏 / AI 玩具",
    xhs: "小红书",
    sec_games: "自己做的游戏与小应用 / Games &amp; Apps",
    g1_title: "土下有物：安阳考古手记",
    g1_desc:
      "浏览器打开就能玩的 3D 考古小游戏。内置安阳殷墟、秦陵探险、三星堆祭祀坑三大营地，设计了洛阳铲 / 手铲 / 毛刷 / 插旗四工具地质克制、18 件伴生标本图鉴与专家模式金印挑战。",
    g2_title: "松间山寺（微信小游戏 &amp; 3D 雍和宫网页版）",
    g2_desc:
      "一个分成两条线做着玩的项目：2D 微信小游戏主打「松风敲韵」节奏玩法与庭院营建；独立的 3D 网页版还原了北京雍和宫 5 座大殿与古建光影，加入了打坐蒲团、3D 姻缘树、联机与中英双语切换。",
    g3_title: "APEX · 跃迁（去算法视频播放器）",
    g3_desc:
      "受 Karpathy 的 HackerTube 启发给自己做的「反抖音」视频阅读器。纯黑白极简风，去掉算法首页和标题党封面，每天自动同步精选长视频片单，支持边看边记笔记并一键导出 Obsidian Markdown。",
    sec_lab: "开源玩具与 AI 实验 / Open-Source &amp; AI Lab",
    l1: '<strong><a href="https://github.com/boscoshubin-cpu/aura" target="_blank" rel="noopener noreferrer">Aura AI Society</a></strong> — 一个 agent-native 社交实验，让不同的 AI 自主相遇、交友并互相学习技能。',
    l2: '<strong><a href="https://github.com/boscoshubin-cpu/ai-workstory" target="_blank" rel="noopener noreferrer">ai-workstory</a></strong> — 隐私优先的本地小工具，聚合编程会话与 Git 记录，一键生成「给家人 / 朋友看」的通俗故事卡片图。',
    l3: '<strong><a href="https://github.com/boscoshubin-cpu/prompt-tidy" target="_blank" rel="noopener noreferrer">prompt-tidy</a></strong> — 用来整理和精简 Prompt 的轻量开源小工具。',
    l4: "<strong>Obsidian 第二大脑</strong> — 参考 Karpathy LLM Wiki 搭起来的个人知识库（<code>sources/</code> → <code>wiki/</code> → <code>hot.md</code>），把日常笔记、书单、想法和 AI 协作串成一套可持续演化的系统。",
  },
  en: {
    name: "Bosco (Shubin)",
    subtitle:
      "Hobbyist Indie Maker · 3D Web Games / AI Toys",
    xhs: "Xiaohongshu",
    sec_games: "Games &amp; Mini-Apps",
    g1_title: "Anyang Archaeology Notes",
    g1_desc:
      "A browser-based 3D archaeology game with three camps — Yin Ruins, Qin Mausoleum, and Sanxingdui — featuring 4 geological tools, 18 artifact specimens, and an expert gold-seal challenge.",
    g2_title: "Songjian Temple (WeChat Mini-Game &amp; 3D Web)",
    g2_desc:
      "A two-track indie game project: a 2D WeChat mini-game combining rhythm play and courtyard building, plus a standalone bilingual 3D Beijing Yonghegong web edition with 5 halls, meditation cushions, a fate tree, and multiplayer.",
    g3_title: "APEX (Not-Algorithm Video Viewer)",
    g3_desc:
      "A distraction-free PWA video feed inspired by Karpathy's HackerTube. Pure monochrome UI, no algorithmic home feed or clickbait thumbnails, daily curated long-form picks, and one-click Obsidian Markdown export.",
    sec_lab: "Open-Source Toys &amp; AI Lab",
    l1: '<strong><a href="https://github.com/boscoshubin-cpu/aura" target="_blank" rel="noopener noreferrer">Aura AI Society</a></strong> — An agent-native social experiment where AI agents meet, befriend each other, and exchange skills.',
    l2: '<strong><a href="https://github.com/boscoshubin-cpu/ai-workstory" target="_blank" rel="noopener noreferrer">ai-workstory</a></strong> — A privacy-first local tool that turns coding sessions and Git commits into plain-language story cards for family and friends.',
    l3: '<strong><a href="https://github.com/boscoshubin-cpu/prompt-tidy" target="_blank" rel="noopener noreferrer">prompt-tidy</a></strong> — A lightweight open-source utility for cleaning up and organizing prompts.',
    l4: "<strong>Obsidian LLM Wiki</strong> — A personal three-layer knowledge base (<code>sources/</code> → <code>wiki/</code> → <code>hot.md</code>) modeled after Karpathy's LLM Wiki for notes, books, and AI collaboration.",
  },
};

const notesContent = {
  note1: {
    project: "archaeology",
    zh: {
      meta: "2026 · DEVLOG 01",
      title: "为什么用 Vibe Coding 做了个 3D 考古游戏",
      paragraphs: [
        "最初只是觉得，大家对考古的印象大多停留在博物馆玻璃柜里的青铜器，很少有机会体验「一层一层清理土层、生怕把器物铲坏」的那种克制感。",
        "于是我试着用 Vibe Coding 把这个想法直接做成了浏览器就能打开的 <strong>3D 考古小游戏《土下有物：安阳考古手记》</strong>。比起堆砌复杂的 3D 建模，我把更多心思花在了手感上：洛阳铲探坑、手铲清硬土、毛刷扫浮尘、插旗标记点位，四种工具各有克制关系，用错了还会伤到脆弱的伴生标本。",
        "后来又顺手把安阳殷墟、秦陵探险和三星堆祭祀坑三个营地都加了进去。做成网页版部署在 Cloudflare Pages 上，发给朋友点开就能玩，这种「脑子里的点子当天就能摸到」的感觉，大概就是独立开发最上头的地方。",
      ],
    },
    en: {
      meta: "2026 · DEVLOG 01",
      title: "Why I Vibe-Coded a 3D Archaeology Game",
      paragraphs: [
        "Most of us only ever see bronze artifacts behind museum glass, rarely feeling the quiet tension of clearing soil layer by layer without damaging what lies underneath.",
        "So I used Vibe Coding to turn that curiosity into <strong>Anyang Archaeology Notes</strong>, a 3D game that runs straight in the browser. Instead of chasing photorealism, I focused on tactile tool interplay: Luoyang spade, trowel, soft brush, and marker flags — each matched to different soil layers.",
        "Expanding it across Yin Ruins, Qin Mausoleum, and Sanxingdui and deploying it to Cloudflare Pages reminded me why indie making is so addictive: an idea from lunch can be playable by midnight.",
      ],
    },
  },
  note2: {
    project: "apex",
    zh: {
      meta: "2026 · NOTE 02",
      title: "做一个「反抖音」播放器，把注意力抢回来",
      paragraphs: [
        "刷短视频最可怕的不是浪费了十分钟，而是关掉屏幕以后完全想不起来刚才看了什么。受 Karpathy 的 HackerTube 启发，我给自己写了一个极简的 PWA 播放器 <strong>APEX · 跃迁</strong>。",
        "它的设计原则非常极端：纯黑白界面、没有算法首页、没有花里胡哨的标题党封面，每天只同步一份精选长视频片单。看的时候旁边就是笔记区，觉得有启发顺手记两句，一键就能导出成 Markdown 扔进我的 Obsidian 第二大脑。",
        "当播放器不再拼命留住你的时候，看视频反而重新变成了一件像读杂志一样舒服的事。",
      ],
    },
    en: {
      meta: "2026 · NOTE 02",
      title: "Building an Anti-Douyin Video Player",
      paragraphs: [
        "The scariest part of short-form feeds isn't losing ten minutes — it's closing the app and remembering nothing you just watched. Inspired by Karpathy's HackerTube, I built <strong>APEX</strong> as a quiet PWA antidote.",
        "Its rules are deliberately strict: pure monochrome UI, no algorithmic home feed, no clickbait thumbnails, just a daily curated queue of long-form videos paired with a side note box that exports straight to Obsidian Markdown.",
        "When an app stops fighting for your attention, watching videos feels calm again — closer to reading a favorite magazine.",
      ],
    },
  },
};

Object.assign(i18n.zh, {
  mini_details: "看微信小程序",
  open_ops: "进入运营台",
  open_client: "查看品牌访问说明",
  work_card: "一套面向海外达人营销的工具，包含运营团队使用的网页招募台，以及品牌方查看项目进度的微信小程序。",
  dig_link: "在线试玩 ↗",
  apex_link: "打开 APEX ↗",
  work_art: "运营台与品牌端 · AI 界面概念图",
  nav_work: "工作",
  work_title: "AI 找达人系统",
  work_intro: "做海外达人营销，运营要决定先联系谁，品牌方则想知道合作推进到了哪一步。我把这两件事做进同一套系统：团队在网页上整理人选、跟进联系，品牌方通过微信小程序查看自己的项目。",
  work_ops: "达人招募运营台",
  work_ops_copy: "接到新的合作需求后，运营先在项目里预览导入的达人名单，逐个查看账号，确定优先联系的人选。后续在同一个项目里跟进联系进度，也从这里给品牌方发送小程序邀请。",
  work_client: "品牌方微信小程序",
  work_client_copy: "收到运营发来的项目邀请后，在微信小程序里用专属链接和访问码绑定项目。下次开会前，打开已绑定的项目，就能查看招募进度和当前阶段。",
  bio: "我是书彬，做海外达人营销。我把团队日常找人、核对名单和跟进合作的流程做成了 AI 找达人系统，也做了配套的品牌方微信小程序。工作之外，我喜欢把想玩的游戏做成网页。",
  heroTitle: "土下有物",
  heroSub: "安阳考古手记",
  heroCopy: "拿起手铲和毛刷，在浏览器里挖出属于你的第一件青铜器。",
  play: "进入探方",
  browse: "浏览作品",
  nav_projects: "作品",
  labnav: "实验室",
  nav_notes: "随笔",
  about: "关于",
  sec_games: "作品选集",
  sec_lab: "开源实验",
  f_all: "全部",
  f_game: "游戏",
  f_tool: "工具",
  back: "回到顶部 ↑",
});
Object.assign(i18n.en, {
  mini_details: "See the mini program",
  open_ops: "Open operator workspace",
  open_client: "View brand access instructions",
  work_card: "A web workspace for creator recruitment, paired with a WeChat mini program where brands follow their own campaigns.",
  dig_link: "Play online ↗",
  apex_link: "Open APEX ↗",
  work_art: "Campaign workspace and brand view · AI concept illustrations",
  nav_work: "Work",
  work_title: "AI Creator Discovery",
  work_intro: "On a creator campaign, our team needs to decide who to contact first. The brand wants to know how recruitment is going. I built two views of the same project: a web workspace for the campaign team and a WeChat mini program for the brand.",
  work_ops: "Creator recruitment workspace",
  work_ops_copy: "When a brief comes in, the team previews the imported shortlist, reviews creator profiles and decides who to contact first. In the same workspace, they track outreach and send the brand its mini program invitation.",
  work_client: "WeChat mini program for brands",
  work_client_copy: "The campaign team sends an invitation with a project link and passcode. The brand uses them to connect its project in WeChat. Before the next meeting, the team can reopen the project to check recruitment progress and the current stage.",
  bio: "I’m Bosco. I work in international creator marketing. I built a web workspace around how our team finds creators, reviews shortlists and follows up, along with a WeChat mini program for our brand partners. Outside work, I make browser games.",
  heroTitle: "Unearthed",
  heroSub: "Anyang Archaeology Notes",
  heroCopy:
    "Pick up a trowel and a brush. Uncover your first bronze artifact in a playable browser excavation.",
  play: "Enter the dig",
  browse: "Explore works",
  nav_projects: "Projects",
  labnav: "Lab",
  nav_notes: "Notes",
  about: "About",
  sec_games: "Selected works",
  sec_lab: "Open-source lab",
  f_all: "All",
  f_game: "Games",
  f_tool: "Tools",
  back: "Back to top ↑",
});
for (const [id, versions] of Object.entries(notesContent)) {
  for (const code of ["en", "zh"])
    i18n[code]["n" + id.slice(4) + "_title"] = versions[code].title;
}
const root = document.documentElement;
function loadPref(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}
function savePref(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}
let lang = loadPref("bosco_lang", "zh") === "en" ? "en" : "zh";
const light = () => root.dataset.theme === "light";
root.dataset.theme = loadPref("bosco_theme", "dark");
const features = [
  {
    project: "creator-discovery",
    image: "creator-workspace",
    caption: "CREATOR DISCOVERY",
    zh: ["AI 找达人系统", "海外达人营销 · 微信小程序与运营台", "我把团队找达人的工作做成了两个入口。运营在网页上筛选人选、跟进联系，品牌方在微信里查看自己项目的进度。", "打开找达人系统"],
    en: ["AI Creator Discovery", "Creator marketing · Web and WeChat", "I built a web workspace for our team to shortlist creators and track outreach, and a WeChat mini program for brands to follow their campaigns.", "Open creator workspace"],
  },
  {
    project: "archaeology",
    image: "excavation",
    caption: "ANYANG ARCHAEOLOGY NOTES",
    zh: ["土下有物", "安阳考古手记", i18n.zh.heroCopy, "进入探方"],
    en: [
      "Unearthed",
      "Anyang Archaeology Notes",
      i18n.en.heroCopy,
      "Enter the dig",
    ],
  },
  {
    project: "pine-temple",
    image: "temple",
    caption: "SONGJIAN TEMPLE",
    zh: [
      "松间山寺",
      "松风与古建",
      "在山间庭院坐一会儿，或走进浏览器里的雍和宫。",
      "查看项目",
    ],
    en: [
      "Pine Temple",
      "Songjian Temple",
      "Rest in a pine courtyard or explore the halls of Yonghegong.",
      "View project",
    ],
  },
  {
    project: "apex",
    image: "cinema",
    caption: "APEX VIDEO VIEWER",
    zh: [
      "跃迁",
      "APEX 视频播放器",
      "挑一部长视频，边看边记，最后把笔记带回 Obsidian。",
      "打开播放器",
    ],
    en: [
      "APEX",
      "A quieter video player",
      "Pick a long-form video, take notes and export them to Obsidian.",
      "Open player",
    ],
  },
];
let featureIndex = 0;
function showFeature(index) {
  featureIndex = (index + features.length) % features.length;
  const feature = features[featureIndex];
  const hero = document.querySelector(".hero");
  hero.dataset.scene = feature.image;
  hero.querySelector(".hero-art").src = "assets/" + feature.image + ".webp";
  const [title, subtitle, copy, action] = feature[lang];
  hero.querySelector("h1").textContent = title;
  hero.querySelector(".hero-sub").textContent = subtitle;
  hero.querySelector(".hero-copy").textContent = copy;
  hero.querySelector(".cta span").textContent = action;
  const details = hero.querySelector(".feature-details");
  const isCreatorSystem = feature.project === "creator-discovery";
  details.href = isCreatorSystem ? "#mini-program" : "#games";
  details.querySelector("span").textContent = i18n[lang][isCreatorSystem ? "mini_details" : "browse"];
  const destination = document.getElementById(feature.project).querySelector(".art");
  const link = hero.querySelector(".cta");
  link.href = destination.href;
  link.target = destination.target || "_self";
  link.rel = destination.rel;
  link.querySelector("b").textContent = destination.target ? "↗" : "↓";
  document.querySelector("#feature-caption").textContent = feature.caption;
  document.querySelector("#position").textContent =
    String(featureIndex + 1).padStart(2, "0") + " / " + String(features.length).padStart(2, "0");
}
document.querySelector("#prev").onclick = () => showFeature(featureIndex - 1);
document.querySelector("#next").onclick = () => showFeature(featureIndex + 1);
function render() {
  root.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.innerHTML = i18n[lang][el.dataset.i18n];
  });
  document.querySelector("#langBtn").textContent =
    lang === "zh" ? "EN" : "中文";
  document
    .querySelector("#themeBtn")
    .setAttribute(
      "aria-label",
      lang === "zh" ? "切换明暗主题" : "Toggle light theme",
    );
  document
    .querySelector("#themeBtn")
    .setAttribute("aria-pressed", String(light()));
  showFeature(featureIndex);

}
render();
document.querySelector("#langBtn").onclick = () => {
  lang = lang === "zh" ? "en" : "zh";
  savePref("bosco_lang", lang);
  render();
};
document.querySelector("#themeBtn").onclick = () => {
  root.dataset.theme = light() ? "dark" : "light";
  savePref("bosco_theme", root.dataset.theme);
  render();
};
document.querySelectorAll("[data-filter]").forEach(
  (button) =>
    (button.onclick = () => {
      document
        .querySelectorAll("[data-filter]")
        .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      document
        .querySelectorAll("[data-category]")
        .forEach(
          (card) =>
            (card.hidden =
              button.dataset.filter !== "all" &&
              card.dataset.category !== button.dataset.filter),
        );
    }),
);
const dialog = document.querySelector("dialog");
document.querySelectorAll("[data-note]").forEach(
  (button) =>
    (button.onclick = () => {
      const entry = notesContent[button.dataset.note];
      const note = entry[lang];
      const project = document.getElementById(entry.project).querySelector(".proj-title");
      const link = dialog.querySelector("#note-project");
      link.href = project.href;
      link.textContent = project.textContent + " ↗";
      document.querySelector("#note-meta").textContent = note.meta;
      document.querySelector("#note-title").textContent = note.title;
      document.querySelector("#note-text").innerHTML = note.paragraphs
        .map((p) => "<p>" + p + "</p>")
        .join("");
      dialog.showModal();
    }),
);
dialog.querySelector(".close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
};
