"use strict";
/* 蛋蛋中文 public static version — all state in localStorage, prefix ddzz_ */
var LS_PROFILES = "ddzz_profiles_v1";
var LS_CURRENT = "ddzz_current_v1";
var STAGES = ["蛋", "灵兽", "幻兽", "圣兽", "神兽", "星兽"];
var STAGE_XP = [0, 100, 300, 600, 1000, 1500];
var STAGE_ICON = ["🥚", "🐣", "🦎", "🦄", "🐲", "🌟"];
var BODY_COLORS = ["#7ed6a5", "#8ec9ff", "#ffb3c8", "#ffd166", "#c3a6ff", "#ffab7a", "#7fe3e0", "#b5e48c"];
var SHOP = [
  { id: "hat", name: "草帽", py: "Cǎo mào · Grass hat", icon: "👒", price: 30 },
  { id: "glasses", name: "星星眼镜", py: "Xīng xing yǎn jìng · Star glasses", icon: "🕶️", price: 50 },
  { id: "scarf", name: "彩虹围巾", py: "Cǎi hóng wéi jīn · Rainbow scarf", icon: "🧣", price: 60 },
  { id: "wand", name: "魔法棒", py: "Mó fǎ bàng · Magic wand", icon: "🪄", price: 80 },
  { id: "wings", name: "飞行翅膀", py: "Fēi xíng chì bǎng · Wings", icon: "🪽", price: 120 },
  { id: "crown", name: "小皇冠", py: "Xiǎo huáng guān · Crown", icon: "👑", price: 150 },
  { id: "cape", name: "英雄披风", py: "Yīng xióng pī fēng · Hero cape", icon: "🦸", price: 100 },
  { id: "giftbox", name: "惊喜礼物盒", py: "Jīng xǐ lǐ wù hé · Surprise box", icon: "🎁", price: 90 }
];
var GIFTS = [
  { xp: 100, name: "进化礼物 · 小铃铛 🔔" },
  { xp: 300, name: "里程碑礼物 · 星星贴纸 ⭐" },
  { xp: 600, name: "里程碑礼物 · 彩虹徽章 🌈" },
  { xp: 1000, name: "里程碑礼物 · 月亮灯 🌙" },
  { xp: 1500, name: "终极礼物 · 星兽王冠 👑" }
];
var FRIENDS = [
  { id: "xiaoyu", name: "小雨", seed: 11, stage: 2, wordsWeek: 26, lines: ["你好！今天你学中文了吗？", "我学会了「苹果」，你呢？", "我们一起复习吧！"] },
  { id: "dashan", name: "大山", seed: 23, stage: 3, wordsWeek: 34, lines: ["哈哈，我的伙伴进化了！", "听音选字我最厉害！", "来一局 PK 吗？"] },
  { id: "meimei", name: "美美", seed: 37, stage: 2, wordsWeek: 19, lines: ["我喜欢读《月亮邮局》。", "谢谢你陪我练习！", "明天见！"] },
  { id: "xiaohu", name: "小虎", seed: 41, stage: 1, wordsWeek: 12, lines: ["我今天打卡啦！", "「太阳」怎么读？我刚学会。", "一起加油！"] },
  { id: "anan", name: "安安", seed: 53, stage: 4, wordsWeek: 41, lines: ["我已经是神兽阶段啦！", "复习队列清空的感觉真好。", "坚持每天学一点点！"] },
  { id: "teacher", name: "老师", seed: 67, stage: 5, wordsWeek: 0, lines: ["小朋友们好！我是老师。", "有不认识的字，记到回家练习里哦。", "今天的第一课在电视台里，去看看吧！"] }
];
var SENTENCE_CARDS = ["你好！", "谢谢你！", "我学会了！", "这个怎么读？", "我们一起玩吧！", "我喜欢中文！", "明天见！", "你真棒！"];
var TV_LINES = [
  { zh: "小朋友们好！我是中文老师。", py: "Xiǎo péng yǒu men hǎo! Wǒ shì Zhōng wén lǎo shī.", en: "Hello kids! I am your Chinese teacher." },
  { zh: "今天我们学三个词。", py: "Jīn tiān wǒ men xué sān gè cí.", en: "Today we learn three words." },
  { zh: "你好！", py: "Nǐ hǎo!", en: "Hello!" },
  { zh: "谢谢！", py: "Xiè xie!", en: "Thank you!" },
  { zh: "再见！", py: "Zài jiàn!", en: "Goodbye!" },
  { zh: "跟我一起说：你好，谢谢，再见！", py: "Gēn wǒ yì qǐ shuō: nǐ hǎo, xiè xie, zài jiàn!", en: "Say with me: hello, thank you, goodbye!" }
];

/* ---------- helpers ---------- */
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function todayStr() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
function shuffle(a) { var r = a.slice(); for (var i = r.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = r[i]; r[i] = r[j]; r[j] = t; } return r; }
function speak(text) {
  try {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-CN"; u.rate = 0.85;
    window.speechSynthesis.speak(u);
  } catch (e) { /* fail silently */ }
}
var toastTimer = null;
function toast(msg) {
  var t = $("toast"); if (!t) return; t.textContent = msg; t.classList.remove("hidden");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.classList.add("hidden"); }, 2200);
}
function hasContactInfo(text) {
  var t = String(text || "");
  if (/\d{5,}/.test(t.replace(/[\s-]/g, ""))) return true;
  if (/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(t)) return true;
  if (/(微信|wechat|weixin|qq|电话|手机号码|instagram|snapchat)/i.test(t)) return true;
  return false;
}

/* ---------- monster SVG (original cartoon creatures, generated) ---------- */
function seededRand(seed) { var s = seed * 9301 + 49297; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
function monsterParams(seed) {
  var r = seededRand(seed || 1);
  return {
    color: BODY_COLORS[Math.floor(r() * BODY_COLORS.length)],
    color2: BODY_COLORS[Math.floor(r() * BODY_COLORS.length)],
    shape: Math.floor(r() * 3),        /* 0 round, 1 tall, 2 wide */
    eyes: 1 + Math.floor(r() * 3),    /* 1-3 */
    antenna: Math.floor(r() * 4),     /* 0 star, 1 spiral, 2 horns, 3 sprout */
    pattern: Math.floor(r() * 3),     /* 0 spots, 1 stripes, 2 plain */
    mouth: Math.floor(r() * 3)
  };
}
function monsterSVG(p, stage, equipped) {
  equipped = equipped || {};
  var body = "";
  if (stage === 0) {
    body = '<ellipse cx="60" cy="68" rx="34" ry="42" fill="#fff8ea" stroke="#2b2b4f" stroke-width="4"/>' +
      '<path d="M32 62 L48 52 L58 64 L72 50 L88 62" fill="none" stroke="' + p.color + '" stroke-width="4"/>' +
      '<circle cx="48" cy="84" r="4" fill="' + p.color + '"/><circle cx="70" cy="92" r="3" fill="' + p.color2 + '"/>';
  } else {
    var rx = p.shape === 2 ? 40 : 32, ry = p.shape === 1 ? 42 : 34;
    var scale = 0.72 + stage * 0.07;
    body += '<g transform="translate(60,66) scale(' + scale + ') translate(-60,-66)">';
    if (equipped.cape) body += '<path d="M28 60 Q8 96 22 112 L44 84 Z" fill="#ff7a59" stroke="#2b2b4f" stroke-width="3"/>';
    if (equipped.wings) body += '<path d="M26 52 Q2 34 8 56 Q2 66 20 70 Z M94 52 Q118 34 112 56 Q118 66 100 70 Z" fill="#bde0fe" stroke="#2b2b4f" stroke-width="3"/>';
    body += '<ellipse cx="60" cy="66" rx="' + rx + '" ry="' + ry + '" fill="' + p.color + '" stroke="#2b2b4f" stroke-width="4"/>';
    if (p.pattern === 0) body += '<circle cx="44" cy="80" r="5" fill="' + p.color2 + '" opacity=".65"/><circle cx="76" cy="88" r="4" fill="' + p.color2 + '" opacity=".65"/><circle cx="70" cy="52" r="3.5" fill="' + p.color2 + '" opacity=".65"/>';
    if (p.pattern === 1) body += '<path d="M32 56 Q60 66 88 56 M34 92 Q60 100 86 92" fill="none" stroke="' + p.color2 + '" stroke-width="5" opacity=".6"/>';
    /* antenna */
    if (p.antenna === 0) body += '<path d="M60 30 L60 18" stroke="#2b2b4f" stroke-width="4"/><path d="M60 6 L63 13 L70 13 L65 18 L67 25 L60 21 L53 25 L55 18 L50 13 L57 13 Z" fill="#ffc93c" stroke="#2b2b4f" stroke-width="2.5"/>';
    if (p.antenna === 1) body += '<path d="M60 30 Q74 16 62 10 Q52 5 56 14" fill="none" stroke="#2b2b4f" stroke-width="4"/>';
    if (p.antenna === 2) body += '<path d="M36 40 Q26 22 38 14 Q44 26 46 36 Z M84 40 Q94 22 82 14 Q76 26 74 36 Z" fill="' + p.color2 + '" stroke="#2b2b4f" stroke-width="3"/>';
    if (p.antenna === 3) body += '<path d="M60 32 L60 18" stroke="#2b2b4f" stroke-width="4"/><ellipse cx="52" cy="14" rx="8" ry="5" fill="#5fd68b" stroke="#2b2b4f" stroke-width="2.5" transform="rotate(-24 52 14)"/><ellipse cx="68" cy="14" rx="8" ry="5" fill="#5fd68b" stroke="#2b2b4f" stroke-width="2.5" transform="rotate(24 68 14)"/>';
    /* eyes */
    var eyeY = 60, ex = p.eyes === 1 ? [60] : (p.eyes === 2 ? [46, 74] : [40, 60, 80]);
    ex.forEach(function (x) { body += '<circle cx="' + x + '" cy="' + eyeY + '" r="7" fill="#fff" stroke="#2b2b4f" stroke-width="2.5"/><circle cx="' + x + '" cy="' + (eyeY + 1) + '" r="3.4" fill="#2b2b4f"/><circle cx="' + (x + 1.4) + '" cy="' + (eyeY - 1) + '" r="1.2" fill="#fff"/>'; });
    /* mouth */
    if (p.mouth === 0) body += '<path d="M50 82 Q60 90 70 82" fill="none" stroke="#2b2b4f" stroke-width="3.5" stroke-linecap="round"/>';
    if (p.mouth === 1) body += '<ellipse cx="60" cy="84" rx="6" ry="4.5" fill="#7a3b2e"/>';
    if (p.mouth === 2) body += '<path d="M50 84 L56 79 L62 84 L68 79" fill="none" stroke="#2b2b4f" stroke-width="3" stroke-linecap="round"/>';
    /* cheeks + feet */
    body += '<circle cx="36" cy="76" r="5" fill="#ff9fb2" opacity=".8"/><circle cx="84" cy="76" r="5" fill="#ff9fb2" opacity=".8"/>';
    body += '<ellipse cx="44" cy="106" rx="10" ry="5" fill="' + p.color2 + '" stroke="#2b2b4f" stroke-width="3"/><ellipse cx="76" cy="106" rx="10" ry="5" fill="' + p.color2 + '" stroke="#2b2b4f" stroke-width="3"/>';
    if (equipped.hat) body += '<path d="M28 40 Q60 14 92 40 Q60 30 28 40Z" fill="#f4d35e" stroke="#2b2b4f" stroke-width="3"/><ellipse cx="60" cy="40" rx="36" ry="5" fill="#f4d35e" stroke="#2b2b4f" stroke-width="3"/>';
    if (equipped.glasses) body += '<g stroke="#2b2b4f" stroke-width="3" fill="#ffe66d" opacity=".9"><path d="M42 52 L45 58 L52 58 L47 62 L49 68 L42 65 L36 68 L38 62 L33 58 L40 58Z"/><path d="M74 52 L77 58 L84 58 L79 62 L81 68 L74 65 L68 68 L70 62 L65 58 L72 58Z"/></g>';
    if (equipped.scarf) body += '<path d="M34 92 Q60 102 86 92 L86 102 Q60 112 34 102Z" fill="#ff7a59" stroke="#2b2b4f" stroke-width="3"/><path d="M44 96 L44 104 M60 99 L60 107 M76 96 L76 104" stroke="#ffc93c" stroke-width="3"/>';
    if (equipped.wand) body += '<path d="M92 84 L108 62" stroke="#8b5e34" stroke-width="4"/><path d="M108 48 L111 57 L120 57 L113 62 L115 71 L108 66 L101 71 L103 62 L96 57 L105 57Z" fill="#ffc93c" stroke="#2b2b4f" stroke-width="2"/>';
    if (equipped.crown) body += '<path d="M42 30 L48 14 L56 26 L60 10 L64 26 L72 14 L78 30Z" fill="#ffd700" stroke="#2b2b4f" stroke-width="3"/>';
    if (equipped.giftbox) body += '<rect x="86" y="86" width="22" height="20" rx="3" fill="#ff7a59" stroke="#2b2b4f" stroke-width="3"/><path d="M97 86 L97 106 M86 95 L108 95" stroke="#ffc93c" stroke-width="3.5"/>';
    body += "</g>";
  }
  return '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="buddy">' + body + "</svg>";
}
function stageOf(xp) { var s = 0; for (var i = 0; i < STAGE_XP.length; i++) { if (xp >= STAGE_XP[i]) s = i; } return s; }
function friendAvatar(f) { return monsterSVG(monsterParams(f.seed), Math.max(1, f.stage), {}); }

/* ---------- storage ---------- */
function loadProfiles() { try { return JSON.parse(localStorage.getItem(LS_PROFILES) || "{}"); } catch (e) { return {}; } }
function saveProfiles(p) { try { localStorage.setItem(LS_PROFILES, JSON.stringify(p)); } catch (e) {} }
var profiles = loadProfiles();
var currentId = null;
try { currentId = localStorage.getItem(LS_CURRENT); } catch (e) {}
var P = null; /* current profile object */
function save() { if (P && currentId) { profiles[currentId] = P; saveProfiles(profiles); } }
function defaultProfile(nickname) {
  return {
    nickname: nickname, seed: null, buddyName: "", personality: "",
    coins: 20, xp: 0, streak: 0, lastCheckin: "", checkedToday: false,
    learned: {}, review: [], reviewDue: {}, marked: [], readDone: {},
    inventory: [], equipped: {}, giftsClaimed: [], chatEnabled: true,
    board: [], threads: {}, pkWins: 0, pkGames: 0, bossWins: 0,
    weekWords: 0, createdAt: Date.now()
  };
}
function addCoins(n) { P.coins = Math.max(0, P.coins + n); }
function addXP(n) {
  var before = stageOf(P.xp);
  P.xp += n;
  var after = stageOf(P.xp);
  if (after > before) {
    toast("🎉 进化啦！你的小伙伴变成了「" + STAGES[after] + "」！");
    GIFTS.forEach(function (g) { if (g.xp <= P.xp && P.giftsClaimed.indexOf(g.name) < 0) P.giftsClaimed.push(g.name); });
  }
  save();
}
function enqueueReview(hanzi) {
  if (P.review.indexOf(hanzi) < 0) { P.review.push(hanzi); }
  P.reviewDue[hanzi] = Date.now();
}
function wordByHanzi(h) { for (var i = 0; i < WORDS.length; i++) { if (WORDS[i].hanzi === h) return WORDS[i]; } return null; }
function learnedWords() { if (!P) return []; return Object.keys(P.learned).map(wordByHanzi).filter(Boolean); }
function poolWords() { var l = learnedWords(); return l.length >= 4 ? l : WORDS.filter(function (w) { return w.level === 1; }); }

/* ---------- screens / navigation ---------- */
function showScreen(id) {
  ["screen-profiles", "screen-hatch", "screen-main"].forEach(function (s) { $(s).classList.toggle("hidden", s !== id); });
}
function gotoView(v) {
  ["home", "learn", "grow", "tv", "chat", "parent"].forEach(function (x) { $("view-" + x).classList.toggle("hidden", x !== v); });
  var navs = document.querySelectorAll("#bottomNav .navbtn");
  navs.forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-goto") === v); });
  if (v === "learn") { renderTasks(); renderCard(); renderReview(); renderReading(curReadLevel); renderMarked(); }
  if (v === "grow") renderGrow();
  if (v === "chat") renderChatAll();
  if (v === "parent") renderParent();
  window.scrollTo(0, 0);
}
function renderHUD() {
  if (!P) return;
  var st = stageOf(P.xp);
  var params = monsterParams(P.seed || 1);
  $("hudCompanion").innerHTML = monsterSVG(params, st, P.equipped);
  $("hudBuddyName").textContent = P.buddyName || "小伙伴";
  $("hudStage").textContent = STAGES[st];
  $("hudCoins").textContent = P.coins;
  $("hudStreak").textContent = P.streak;
  var lo = STAGE_XP[st], hi = st < 5 ? STAGE_XP[st + 1] : STAGE_XP[5];
  var pct = st >= 5 ? 100 : Math.round(((P.xp - lo) / (hi - lo)) * 100);
  $("hudXPBar").style.width = pct + "%";
  $("hudXPText").textContent = st >= 5 ? P.xp + " XP · 最高阶段！" : P.xp + " XP · 距" + STAGES[st + 1] + "还差 " + (hi - P.xp) + " XP";
  $("homeCompanion").innerHTML = monsterSVG(params, st, P.equipped);
  $("homeBuddyLine").textContent = (P.buddyName || "小伙伴") + "（" + STAGES[st] + "）陪你一起学中文！性格：" + (P.personality || "元气");
  var due = P.review.length;
  $("homeTodayLine").textContent = "已学 " + Object.keys(P.learned).length + " 个词 · 待复习 " + due + " 个 · ⭐ " + P.coins;
  var cb = $("checkinBtn");
  cb.disabled = P.lastCheckin === todayStr();
  cb.innerHTML = P.lastCheckin === todayStr() ? "✅ 今天已打卡 Checked in" : "📅 今日打卡 <span class='en'>Check in today</span>";
}

/* ---------- profiles ---------- */
function renderProfiles() {
  var list = $("profileList"); list.innerHTML = "";
  var ids = Object.keys(profiles);
  if (!ids.length) { var p = document.createElement("p"); p.className = "hint"; p.textContent = "还没有档案，先在下面建一个吧！No profiles yet — create one below."; list.appendChild(p); }
  ids.forEach(function (id) {
    var pr = profiles[id];
    var b = document.createElement("button"); b.className = "profile-item";
    var av = document.createElement("span"); av.className = "pava"; av.innerHTML = monsterSVG(monsterParams(pr.seed || 1), stageOf(pr.xp || 0), pr.equipped || {});
    var tx = document.createElement("span");
    var nm = document.createElement("span"); nm.textContent = pr.nickname;
    var sm = document.createElement("small"); sm.textContent = "伙伴：" + (pr.buddyName || "—") + " · " + STAGES[stageOf(pr.xp || 0)] + " · 已学 " + Object.keys(pr.learned || {}).length + " 词";
    tx.appendChild(nm); tx.appendChild(sm);
    b.appendChild(av); b.appendChild(tx);
    b.addEventListener("click", function () { enterProfile(id); });
    list.appendChild(b);
  });
}
function enterProfile(id) {
  currentId = id; P = profiles[id];
  try { localStorage.setItem(LS_CURRENT, id); } catch (e) {}
  if (!P.seed) { startHatch(); return; }
  showScreen("screen-main"); renderHUD(); gotoView("home");
}

/* ---------- hatching ---------- */
var hatchSeed = 1, hatchLeft = 3, hatchCracked = false, hatchPers = "";
function startHatch() {
  hatchSeed = Math.floor(Math.random() * 90000) + 10; hatchLeft = 3; hatchCracked = false; hatchPers = "";
  $("rerollLeft").textContent = hatchLeft;
  $("hatchForm").classList.add("hidden");
  $("crackBtn").classList.remove("hidden"); $("rerollBtn").classList.remove("hidden");
  $("hatchHint").innerHTML = "每颗蛋里都住着一只独一无二的小伙伴！<br><span class='en'>Every egg holds a one-of-a-kind buddy!</span>";
  renderHatchEgg();
  showScreen("screen-hatch");
}
function renderHatchEgg() { $("hatchStage").innerHTML = monsterSVG(monsterParams(hatchSeed), 0, {}); }
function initHatch() {
  $("rerollBtn").addEventListener("click", function () {
    if (hatchLeft <= 0) { $("hatchMsg").textContent = "换蛋机会用完啦，就这颗啦！No re-rolls left."; return; }
    hatchLeft--; $("rerollLeft").textContent = hatchLeft;
    hatchSeed = Math.floor(Math.random() * 90000) + 10; renderHatchEgg();
  });
  $("crackBtn").addEventListener("click", function () {
    hatchCracked = true;
    $("hatchStage").innerHTML = monsterSVG(monsterParams(hatchSeed), 1, {});
    $("hatchHint").textContent = "哇！孵出来啦！它以后会陪你一起学中文、一起长大。";
    $("crackBtn").classList.add("hidden"); $("rerollBtn").classList.add("hidden");
    $("hatchForm").classList.remove("hidden");
    speak("你好");
  });
  document.querySelectorAll(".pers").forEach(function (b) {
    b.addEventListener("click", function () {
      hatchPers = b.getAttribute("data-pers");
      document.querySelectorAll(".pers").forEach(function (x) { x.classList.toggle("sel", x === b); });
    });
  });
  $("finishHatchBtn").addEventListener("click", function () {
    var nm = $("buddyName").value.trim();
    if (!nm) { $("hatchMsg").textContent = "先给小伙伴起个名字吧！Give your buddy a name first."; return; }
    if (!hatchPers) { $("hatchMsg").textContent = "选一个性格吧！Pick a personality."; return; }
    P.seed = hatchSeed; P.buddyName = nm; P.personality = hatchPers;
    addXP(10); save();
    toast("🎉 " + nm + " 诞生啦！");
    showScreen("screen-main"); renderHUD(); gotoView("home");
  });
  $("createProfileBtn").addEventListener("click", function () {
    var nick = $("newNickname").value.trim();
    if (!nick) { $("profileMsg").textContent = "先写一个昵称吧！Enter a nickname first."; return; }
    var id = "p" + Date.now().toString(36) + Math.floor(Math.random() * 999);
    profiles[id] = defaultProfile(nick); saveProfiles(profiles);
    currentId = id; P = profiles[id];
    try { localStorage.setItem(LS_CURRENT, id); } catch (e) {}
    $("newNickname").value = ""; $("profileMsg").textContent = "";
    startHatch();
  });
  $("switchProfileBtn").addEventListener("click", function () { save(); renderProfiles(); showScreen("screen-profiles"); });
  $("deleteProfileBtn").addEventListener("click", function () {
    if (!window.confirm("确定删除当前档案吗？学习记录会一起删掉。Delete this profile?")) return;
    delete profiles[currentId]; saveProfiles(profiles);
    try { localStorage.removeItem(LS_CURRENT); } catch (e) {}
    P = null; currentId = null; renderProfiles(); showScreen("screen-profiles");
  });
}

/* ---------- daily tasks & check-in ---------- */
function renderTasks() {
  var learnedToday = Object.keys(P.learned).filter(function (h) { return new Date(P.learned[h]).toDateString() === new Date().toDateString(); }).length;
  var tasks = [
    { label: "📅 今日打卡 Check in", done: P.lastCheckin === todayStr() },
    { label: "🗂️ 学 3 个新词 Learn 3 new words (" + Math.min(3, learnedToday) + "/3)", done: learnedToday >= 3 },
    { label: "🧠 完成每日复习 Finish daily review", done: P.review.length === 0 },
    { label: "🏠 练完回家练习词 Practice marked words", done: P.marked.length === 0 }
  ];
  var ul = $("taskList"); ul.innerHTML = "";
  tasks.forEach(function (t) { var li = document.createElement("li"); if (t.done) li.className = "done"; li.textContent = (t.done ? "✅ " : "⬜ ") + t.label; ul.appendChild(li); });
}
function initCheckin() {
  $("checkinBtn").addEventListener("click", function () {
    if (P.lastCheckin === todayStr()) return;
    var y = new Date(); y.setDate(y.getDate() - 1);
    var yStr = y.getFullYear() + "-" + (y.getMonth() + 1) + "-" + y.getDate();
    P.streak = (P.lastCheckin === yStr) ? P.streak + 1 : 1;
    P.lastCheckin = todayStr();
    addCoins(20); addXP(10); save(); renderHUD();
    toast("📅 打卡成功！+20⭐ +10 XP，连续 " + P.streak + " 天");
  });
}

/* ---------- flashcards ---------- */
var curLevel = 1, curIdx = 0;
function levelWords() { return WORDS.filter(function (w) { return w.level === curLevel; }); }
function renderCard() {
  var ws = levelWords(); if (curIdx >= ws.length) curIdx = 0;
  var w = ws[curIdx];
  $("fcCategory").textContent = w.category + " · " + (curIdx + 1) + " / " + ws.length;
  $("fcHanzi").textContent = w.hanzi; $("fcPinyin").textContent = w.pinyin; $("fcEnglish").textContent = w.english;
  var done = !!P.learned[w.hanzi];
  $("fcState").textContent = done ? "✅ 已学会 Learned" : "";
  $("fcLearned").disabled = done;
  var n = Object.keys(P.learned).length;
  $("fcProgress").textContent = "全站已学 " + n + " / 90 个词 · Words learned: " + n + " / 90";
}
function initCards() {
  document.querySelectorAll(".lvtab").forEach(function (b) {
    b.addEventListener("click", function () { curLevel = +b.getAttribute("data-level"); curIdx = 0; syncTabs(); renderCard(); });
  });
  $("fcPrev").addEventListener("click", function () { var ws = levelWords(); curIdx = (curIdx - 1 + ws.length) % ws.length; renderCard(); });
  $("fcNext").addEventListener("click", function () { var ws = levelWords(); curIdx = (curIdx + 1) % ws.length; renderCard(); });
  $("fcSpeak").addEventListener("click", function () { speak(levelWords()[curIdx].hanzi); });
  $("fcLearned").addEventListener("click", function () {
    var w = levelWords()[curIdx];
    if (P.learned[w.hanzi]) return;
    P.learned[w.hanzi] = Date.now(); P.weekWords++;
    enqueueReview(w.hanzi);
    addCoins(10); addXP(12); save(); renderCard(); renderTasks(); renderHUD();
    toast("⭐ +10 · XP +12 「" + w.hanzi + "」学会啦！");
  });
}
function syncTabs() {
  document.querySelectorAll(".lvtab").forEach(function (b) { b.classList.toggle("sel", +b.getAttribute("data-level") === curLevel); });
  document.querySelectorAll(".rdtab").forEach(function (b) { b.classList.toggle("sel", +b.getAttribute("data-level") === curReadLevel); });
}

/* ---------- review ---------- */
function renderReview() {
  var q = P.review.slice().sort(function (a, b) { return (P.reviewDue[a] || 0) - (P.reviewDue[b] || 0); });
  if (!q.length) { $("reviewArea").classList.add("hidden"); $("reviewEmpty").classList.remove("hidden"); return; }
  $("reviewArea").classList.remove("hidden"); $("reviewEmpty").classList.add("hidden");
  var w = wordByHanzi(q[0]); if (!w) { P.review.shift(); save(); renderReview(); return; }
  $("rvHanzi").textContent = w.hanzi; $("rvPinyin").textContent = w.pinyin; $("rvEnglish").textContent = w.english;
  $("reviewArea").setAttribute("data-hanzi", w.hanzi);
}
function initReview() {
  $("rvSpeak").addEventListener("click", function () { speak($("reviewArea").getAttribute("data-hanzi")); });
  $("rvKnow").addEventListener("click", function () {
    var h = $("reviewArea").getAttribute("data-hanzi");
    P.review = P.review.filter(function (x) { return x !== h; }); delete P.reviewDue[h];
    addCoins(5); addXP(6); save(); renderReview(); renderTasks(); renderHUD(); toast("😎 记得！+5⭐");
  });
  $("rvForgot").addEventListener("click", function () {
    var h = $("reviewArea").getAttribute("data-hanzi");
    P.review = P.review.filter(function (x) { return x !== h; }); P.review.push(h); P.reviewDue[h] = Date.now();
    save(); renderReview(); toast("😅 没关系，它会更常出现，多练几次！");
  });
}

/* ---------- game 1: listen & pick ---------- */
var lgAnswer = null, lgScore = 0, lgLocked = false;
function newListenQ(container, onDone) {
  var pool = poolWords();
  var ans = pool[Math.floor(Math.random() * pool.length)];
  var opts = shuffle(pool.filter(function (w) { return w.hanzi !== ans.hanzi; })).slice(0, 3);
  opts = shuffle(opts.concat([ans]));
  container.innerHTML = "";
  var locked = false;
  opts.forEach(function (w) {
    var b = document.createElement("button"); b.textContent = w.hanzi;
    b.addEventListener("click", function () {
      if (locked) return; locked = true;
      var right = w.hanzi === ans.hanzi;
      b.className = right ? "right" : "wrong";
      if (!right) { container.querySelectorAll("button").forEach(function (x) { if (x.textContent === ans.hanzi) x.className = "right"; }); }
      onDone(right, ans);
    });
    container.appendChild(b);
  });
  return ans;
}
function initListen() {
  function next() {
    lgLocked = false;
    lgAnswer = newListenQ($("lgOptions"), function (right, ans) {
      if (right) { lgScore++; addCoins(2); addXP(5); $("lgFeedback").textContent = "🎉 对啦！" + ans.hanzi + "（" + ans.pinyin + "）"; }
      else { enqueueReview(ans.hanzi); save(); $("lgFeedback").textContent = "差一点！是「" + ans.hanzi + "」（" + ans.pinyin + "），已加入复习队列。"; }
      $("lgScore").textContent = lgScore; save(); renderHUD();
      setTimeout(next, 1400);
    });
    speak(lgAnswer.hanzi);
  }
  $("lgSpeak").addEventListener("click", function () { if (lgAnswer) speak(lgAnswer.hanzi); else next(); });
  next();
}

/* ---------- game 2: matching ---------- */
var matchSel = null, matchDone = 0;
function initMatch() {
  function build() {
    var pool = shuffle(poolWords()).slice(0, 4);
    matchSel = null; matchDone = 0;
    $("matchFeedback").textContent = "点一个汉字，再点它的拼音！Tap a word, then its pinyin.";
    var tiles = [];
    pool.forEach(function (w) { tiles.push({ t: w.hanzi, key: w.hanzi, kind: "h" }); tiles.push({ t: w.pinyin, key: w.hanzi, kind: "p" }); });
    var board = $("matchBoard"); board.innerHTML = "";
    shuffle(tiles).forEach(function (tile) {
      var b = document.createElement("button"); b.className = "match-tile"; b.textContent = tile.t;
      b.addEventListener("click", function () {
        if (b.classList.contains("done")) return;
        if (!matchSel) { matchSel = { btn: b, tile: tile }; b.classList.add("sel"); if (tile.kind === "h") speak(tile.t); return; }
        if (matchSel.btn === b) { b.classList.remove("sel"); matchSel = null; return; }
        if (matchSel.tile.key === tile.key && matchSel.tile.kind !== tile.kind) {
          b.classList.add("done"); matchSel.btn.classList.add("done"); matchSel.btn.classList.remove("sel");
          matchDone++; addXP(4);
          if (matchDone === pool.length) { addCoins(10); addXP(6); $("matchFeedback").textContent = "🎉 全部配对成功！+10⭐"; setTimeout(build, 1600); }
          else $("matchFeedback").textContent = "配对成功！Matched!";
        } else {
          var wrongWord = wordByHanzi(tile.kind === "h" ? tile.key : matchSel.tile.key);
          if (wrongWord) enqueueReview(wrongWord.hanzi);
          $("matchFeedback").textContent = "不对哦，再试试！答错的词进了复习队列。";
          matchSel.btn.classList.remove("sel");
        }
        matchSel = null; save(); renderHUD();
      });
      board.appendChild(b);
    });
  }
  $("matchRestart").addEventListener("click", build);
  build();
}

/* ---------- boss battle ---------- */
var boss = null;
function initBoss() {
  $("bossStart").addEventListener("click", function () {
    boss = { bhp: 100, php: 100, combo: 0, over: false };
    $("bossFeedback").textContent = "词怪出现了！答对拼音对应的汉字来攻击它！";
    bossRender(); bossNext();
  });
  function bossRender() {
    $("bossHP").style.width = Math.max(0, boss.bhp) + "%";
    $("playerHP").style.width = Math.max(0, boss.php) + "%";
  }
  function bossNext() {
    if (!boss || boss.over) return;
    var pool = poolWords();
    var ans = pool[Math.floor(Math.random() * pool.length)];
    $("bossPrompt").textContent = "🔊 拼音：" + ans.pinyin + "（" + ans.english + "）— 是哪个汉字？";
    var box = $("bossOptions"); box.innerHTML = "";
    var opts = shuffle(pool.filter(function (w) { return w.hanzi !== ans.hanzi; })).slice(0, 3).concat([ans]);
    shuffle(opts).forEach(function (w) {
      var b = document.createElement("button"); b.textContent = w.hanzi;
      b.addEventListener("click", function () {
        if (!boss || boss.over) return;
        if (w.hanzi === ans.hanzi) {
          boss.combo++;
          var dmg = boss.combo >= 3 ? 40 : 20;
          boss.bhp -= dmg; addXP(5);
          $("bossFeedback").textContent = boss.combo >= 3 ? "💥 暴击 ×2！-" + dmg : "⚔️ 打中啦！-" + dmg;
          speak(ans.hanzi);
        } else {
          boss.combo = 0; boss.php -= 15; enqueueReview(ans.hanzi);
          $("bossFeedback").textContent = "😖 答错了，被词怪反击 -15！「" + ans.hanzi + "」进了复习队列。";
        }
        bossRender(); save(); renderHUD();
        if (boss.bhp <= 0) { boss.over = true; P.bossWins++; addCoins(30); addXP(20); save(); renderHUD(); $("bossFeedback").textContent = "🏆 打败词怪啦！+30⭐ +20 XP"; $("bossOptions").innerHTML = ""; return; }
        if (boss.php <= 0) { boss.over = true; save(); $("bossFeedback").textContent = "💤 这次没打过，复习一下再来挑战吧！"; $("bossOptions").innerHTML = ""; return; }
        setTimeout(bossNext, 900);
      });
      box.appendChild(b);
    });
  }
}

/* ---------- reading ---------- */
var curReadLevel = 1, markMode = false;
function renderReading(level) {
  curReadLevel = level; syncTabs();
  var r = READINGS[level];
  $("readTitle").textContent = r.title + " · Level " + level;
  var box = $("readText"); box.innerHTML = "";
  var bar = $("readPinyinBar"); if (bar) bar.textContent = "";
  r.text.split("").forEach(function (ch) {
    if (/[，。！？：、\s]/.test(ch)) { var s = document.createElement("span"); s.className = "punct"; s.textContent = ch; box.appendChild(s); return; }
    var sp = document.createElement("span"); sp.className = "ch" + (P.marked.indexOf(ch) >= 0 ? " marked" : "");
    sp.textContent = ch; sp.setAttribute("data-ch", ch);
    sp.addEventListener("click", function () {
      var py = CHAR_PINYIN[ch] || "";
      if (bar) bar.textContent = "「" + ch + "」拼音：" + (py || "—");
      if (markMode) { toggleMark(ch, sp); return; }
      speak(ch);
      if (P.marked.indexOf(ch) >= 0) { /* second tap while marked also toggles off in normal mode */ }
    });
    box.appendChild(sp);
  });
}
function toggleMark(ch, sp) {
  var i = P.marked.indexOf(ch);
  if (i >= 0) { P.marked.splice(i, 1); sp.classList.remove("marked"); toast("取消标记「" + ch + "」"); }
  else { P.marked.push(ch); sp.classList.add("marked"); toast("⭐ 「" + ch + "」已加入回家练习"); }
  save(); renderMarked();
}
function renderMarked() {
  var box = $("markedList"); box.innerHTML = "";
  if (!P.marked.length) { var p = document.createElement("p"); p.className = "hint"; p.textContent = "还没有标记的字。在短文里打开「标记模式」，点不认识的字就会出现在这里。"; box.appendChild(p); return; }
  P.marked.forEach(function (ch) {
    var d = document.createElement("span"); d.className = "marked-item";
    var t = document.createElement("span"); t.textContent = ch;
    var sm = document.createElement("small"); sm.textContent = CHAR_PINYIN[ch] || "";
    var b1 = document.createElement("button"); b1.textContent = "🔊"; b1.addEventListener("click", function () { speak(ch); });
    var b2 = document.createElement("button"); b2.textContent = "✔会了"; b2.addEventListener("click", function () {
      P.marked = P.marked.filter(function (x) { return x !== ch; });
      addCoins(4); addXP(5); save(); renderMarked(); renderReading(curReadLevel); renderHUD(); toast("🎉 「" + ch + "」学会啦！+4⭐");
    });
    d.appendChild(t); d.appendChild(sm); d.appendChild(b1); d.appendChild(b2);
    box.appendChild(d);
  });
}
function initReading() {
  document.querySelectorAll(".rdtab").forEach(function (b) { b.addEventListener("click", function () { renderReading(+b.getAttribute("data-level")); }); });
  $("readSpeakAll").addEventListener("click", function () { speak(READINGS[curReadLevel].text); P.readDone[curReadLevel] = true; addXP(5); save(); renderHUD(); });
  $("markModeBtn").addEventListener("click", function () { markMode = !markMode; $("markModeState").textContent = markMode ? "开 On" : "关 Off"; toast(markMode ? "⭐ 标记模式开：点字 = 标记不认识" : "标记模式关：点字 = 听读音"); });
}

/* ---------- growth park ---------- */
function renderGrow() {
  var st = stageOf(P.xp);
  $("growCompanion").innerHTML = monsterSVG(monsterParams(P.seed || 1), st, P.equipped);
  $("growInfo").textContent = P.nickname + " 的伙伴「" + (P.buddyName || "") + "」· 性格 " + (P.personality || "") + " · 当前阶段：" + STAGES[st] + " · " + P.xp + " XP";
  var road = $("growthRoad"); road.innerHTML = "";
  STAGES.forEach(function (name, i) {
    var d = document.createElement("div"); d.className = "road-step" + (i === st ? " now" : (i < st ? " done" : ""));
    var dot = document.createElement("div"); dot.className = "road-dot"; dot.textContent = STAGE_ICON[i];
    var rn = document.createElement("span"); rn.className = "rname"; rn.textContent = name;
    var rx = document.createElement("span"); rx.className = "rxp"; rx.textContent = STAGE_XP[i] + " XP";
    d.appendChild(dot); d.appendChild(rn); d.appendChild(rx); road.appendChild(d);
  });
  $("walletCoins").textContent = P.coins;
  var gs = $("giftShelf"); gs.innerHTML = "";
  GIFTS.forEach(function (g) {
    var got = P.giftsClaimed.indexOf(g.name) >= 0;
    var d = document.createElement("span"); d.className = "gift" + (got ? " got" : "");
    d.textContent = (got ? "✅ " : "🔒 ") + g.name + "（" + g.xp + " XP）";
    gs.appendChild(d);
  });
  var shop = $("shopGrid"); shop.innerHTML = "";
  SHOP.forEach(function (item) {
    var owned = P.inventory.indexOf(item.id) >= 0;
    var eq = !!P.equipped[item.id];
    var d = document.createElement("div"); d.className = "shop-item";
    var ico = document.createElement("div"); ico.className = "sico"; ico.textContent = item.icon;
    var nm = document.createElement("div"); nm.textContent = item.name;
    var py = document.createElement("small"); py.textContent = item.py;
    var btn = document.createElement("button"); btn.className = "btn" + (eq ? " btn-primary" : "");
    btn.textContent = owned ? (eq ? "穿着中 Wearing" : "穿上 Equip") : "⭐ " + item.price + " 购买 Buy";
    btn.addEventListener("click", function () {
      if (!owned) {
        if (P.coins < item.price) { toast("⭐ 不够啦，去学习赚星星吧！"); return; }
        P.coins -= item.price; P.inventory.push(item.id); P.equipped[item.id] = true;
        toast("🎉 买到「" + item.name + "」并穿上啦！");
      } else { P.equipped[item.id] = !P.equipped[item.id]; }
      save(); renderGrow(); renderHUD();
    });
    d.appendChild(ico); d.appendChild(nm); d.appendChild(py); d.appendChild(document.createElement("br")); d.appendChild(btn);
    shop.appendChild(d);
  });
  var inv = $("inventoryList"); inv.innerHTML = "";
  if (!P.inventory.length) { var p = document.createElement("p"); p.className = "hint"; p.textContent = "背包空空的，用学习赚的星星去商店买装扮吧！"; inv.appendChild(p); }
  P.inventory.forEach(function (id) {
    var item = SHOP.filter(function (s) { return s.id === id; })[0]; if (!item) return;
    var d = document.createElement("span"); d.className = "inv-item"; d.textContent = item.icon + " " + item.name + (P.equipped[id] ? "（穿着中）" : "");
    inv.appendChild(d);
  });
}

/* ---------- teacher TV ---------- */
var tvTimer = null;
function renderTV() {
  var box = $("tvLines"); box.innerHTML = "";
  TV_LINES.forEach(function (line, i) {
    var b = document.createElement("button"); b.className = "tv-line"; b.id = "tvLine" + i;
    var zh = document.createElement("span"); zh.textContent = line.zh;
    var sm = document.createElement("small"); sm.textContent = line.py + " · " + line.en;
    b.appendChild(zh); b.appendChild(sm);
    b.addEventListener("click", function () { playTVLine(i); });
    box.appendChild(b);
  });
}
function playTVLine(i) {
  document.querySelectorAll(".tv-line").forEach(function (el) { el.classList.remove("playing"); });
  var el = $("tvLine" + i); if (el) el.classList.add("playing");
  speak(TV_LINES[i].zh);
}
function initTV() {
  renderTV();
  $("tvPlayAll").addEventListener("click", function () {
    var i = 0;
    if (tvTimer) clearInterval(tvTimer);
    playTVLine(0);
    tvTimer = setInterval(function () {
      i++;
      if (i >= TV_LINES.length) { clearInterval(tvTimer); tvTimer = null; document.querySelectorAll(".tv-line").forEach(function (el) { el.classList.remove("playing"); }); return; }
      playTVLine(i);
    }, 2600);
  });
}

/* ---------- chat island ---------- */
var curThread = null;
function myAvatarHTML() { return monsterSVG(monsterParams(P.seed || 1), Math.max(1, stageOf(P.xp)), P.equipped); }
function threadOf(fid) {
  if (!P.threads[fid]) {
    var f = FRIENDS.filter(function (x) { return x.id === fid; })[0];
    P.threads[fid] = [{ who: "them", text: f.lines[0] }];
    save();
  }
  return P.threads[fid];
}
function renderChatAll() {
  var off = !P.chatEnabled;
  $("chatOff").classList.toggle("hidden", !off);
  $("chatOn").classList.toggle("hidden", off);
  if (off) return;
  $("threadView").classList.add("hidden"); $("chatListView").classList.remove("hidden");
  renderChatList(); renderBoard(); renderLeaderboard(); renderPKArea(null);
}
function renderChatList() {
  var box = $("chatList"); box.innerHTML = "";
  FRIENDS.forEach(function (f) {
    var msgs = P.threads[f.id] || [];
    var last = msgs.length ? msgs[msgs.length - 1].text : f.lines[0];
    var b = document.createElement("button"); b.className = "chat-item";
    var av = document.createElement("span"); av.className = "cava"; av.innerHTML = friendAvatar(f);
    var meta = document.createElement("span"); meta.className = "cmeta";
    var nm = document.createElement("span"); nm.className = "cname"; nm.textContent = f.name + " · " + STAGES[f.stage];
    var ls = document.createElement("span"); ls.className = "clast"; ls.textContent = last;
    meta.appendChild(nm); meta.appendChild(document.createElement("br")); meta.appendChild(ls);
    var pk = document.createElement("button"); pk.className = "btn chip"; pk.textContent = "⚔️ PK";
    pk.addEventListener("click", function (ev) { ev.stopPropagation(); startPK(f); });
    b.appendChild(av); b.appendChild(meta); b.appendChild(pk);
    b.addEventListener("click", function () { openThread(f.id); });
    box.appendChild(b);
  });
}
function openThread(fid) {
  curThread = fid; threadOf(fid);
  var f = FRIENDS.filter(function (x) { return x.id === fid; })[0];
  $("threadTitle").textContent = f.name + "（伙伴：" + STAGES[f.stage] + "）";
  $("chatListView").classList.add("hidden"); $("threadView").classList.remove("hidden");
  $("sentencePanel").classList.add("hidden"); $("chatMsg").textContent = "";
  renderThread();
}
function renderThread() {
  var box = $("threadMsgs"); box.innerHTML = "";
  var f = FRIENDS.filter(function (x) { return x.id === curThread; })[0];
  (P.threads[curThread] || []).forEach(function (m) {
    var row = document.createElement("div"); row.className = "bubble-row" + (m.who === "me" ? " me" : "");
    var av = document.createElement("span"); av.className = "bava"; av.innerHTML = m.who === "me" ? myAvatarHTML() : friendAvatar(f);
    var bub = document.createElement("span"); bub.className = "bubble"; bub.textContent = m.text;
    row.appendChild(av); row.appendChild(bub); box.appendChild(row);
  });
  box.scrollTop = box.scrollHeight;
}
function sendChat(text) {
  text = String(text || "").trim();
  if (!text) return;
  if (hasContactInfo(text)) { $("chatMsg").textContent = "🛡️ 不能发电话、微信等联系方式哦！Contact info is blocked for safety."; return; }
  $("chatMsg").textContent = "";
  P.threads[curThread].push({ who: "me", text: text }); save(); renderThread();
  var f = FRIENDS.filter(function (x) { return x.id === curThread; })[0];
  setTimeout(function () {
    var reply = f.lines[Math.floor(Math.random() * f.lines.length)];
    P.threads[curThread].push({ who: "them", text: reply }); save();
    if (curThread && !$("threadView").classList.contains("hidden")) renderThread();
  }, 900);
}
function initChat() {
  $("threadBack").addEventListener("click", function () { curThread = null; renderChatAll(); });
  $("plusBtn").addEventListener("click", function () {
    var panel = $("sentencePanel"); panel.innerHTML = "";
    SENTENCE_CARDS.forEach(function (s) {
      var b = document.createElement("button"); b.className = "btn chip"; b.textContent = s;
      b.addEventListener("click", function () { sendChat(s); speak(s); panel.classList.add("hidden"); });
      panel.appendChild(b);
    });
    panel.classList.toggle("hidden");
  });
  $("chatSend").addEventListener("click", function () { var v = $("chatInput").value; $("chatInput").value = ""; sendChat(v); });
  $("chatInput").addEventListener("keydown", function (e) { if (e.key === "Enter") { var v = $("chatInput").value; $("chatInput").value = ""; sendChat(v); } });
  $("pkStart").addEventListener("click", function () { startPK(FRIENDS[Math.floor(Math.random() * 5)]); });
  $("boardPost").addEventListener("click", postBoard);
}
function postBoard() {
  var v = $("boardInput").value.trim();
  if (!v) return;
  if (hasContactInfo(v)) { $("boardMsg").textContent = "🛡️ 留言里不能写电话、微信等联系方式哦！"; return; }
  $("boardMsg").textContent = "";
  P.board.push({ who: P.nickname, text: v, time: Date.now() });
  $("boardInput").value = ""; save(); renderBoard(); toast("📌 留言发布啦！");
}
function renderBoard() {
  var box = $("boardList"); if (!box) return; box.innerHTML = "";
  var seedMsgs = [
    { who: "老师", text: "欢迎来到蛋蛋中文！每天学一点点，伙伴就会长大哦。", time: 0 },
    { who: "小雨", text: "我今天学会了 5 个词！", time: 0 }
  ];
  seedMsgs.concat(P.board.slice(-20)).forEach(function (m) {
    var d = document.createElement("div"); d.className = "board-item";
    var who = document.createElement("span"); who.className = "bwho"; who.textContent = m.who;
    var tm = document.createElement("span"); tm.className = "btime"; tm.textContent = m.time ? " · " + new Date(m.time).toLocaleDateString() : "";
    var tx = document.createElement("div"); tx.textContent = m.text;
    d.appendChild(who); d.appendChild(tm); d.appendChild(tx); box.appendChild(d);
  });
}
function renderLeaderboard() {
  var box = $("leaderboard"); box.innerHTML = "";
  var rows = FRIENDS.filter(function (f) { return f.id !== "teacher"; }).map(function (f) { return { name: f.name, n: f.wordsWeek, f: f }; });
  rows.push({ name: P.nickname + "（我）", n: P.weekWords, me: true });
  rows.sort(function (a, b) { return b.n - a.n; });
  rows.forEach(function (r, i) {
    var d = document.createElement("div"); d.className = "lb-row" + (r.me ? " me" : "");
    var medal = document.createElement("span"); medal.textContent = ["🥇", "🥈", "🥉"][i] || (i + 1) + ".";
    d.appendChild(medal);
    if (r.f) { var av = document.createElement("span"); av.className = "lava"; av.innerHTML = friendAvatar(r.f); d.appendChild(av); }
    else { var av2 = document.createElement("span"); av2.className = "lava"; av2.innerHTML = myAvatarHTML(); d.appendChild(av2); }
    var nm = document.createElement("span"); nm.textContent = r.name + " · 本周学 " + r.n + " 词";
    d.appendChild(nm); box.appendChild(d);
  });
}

/* ---------- friend PK ---------- */
var pk = null;
function renderPKArea(html) { var a = $("pkArea"); if (typeof html === "string") a.innerHTML = html; }
function startPK(friend) {
  pk = { friend: friend, round: 0, me: 0, them: 0, total: 5 };
  renderPKArea("");
  pkNext();
}
function pkNext() {
  var area = $("pkArea"); area.innerHTML = "";
  if (pk.round >= pk.total) {
    var win = pk.me > pk.them, draw = pk.me === pk.them;
    P.pkGames++;
    var reward = win ? 20 : (draw ? 12 : 6);
    if (win) P.pkWins++;
    addCoins(reward); addXP(win ? 15 : 8); save(); renderHUD(); renderLeaderboard();
    var p = document.createElement("p"); p.className = "pk-q";
    p.textContent = (win ? "🏆 你赢啦！" : draw ? "🤝 平局！" : "💪 差一点，下次再来！") + " " + pk.me + " : " + pk.them + " · +" + reward + "⭐";
    area.appendChild(p); pk = null; return;
  }
  var title = document.createElement("p"); title.className = "pk-q";
  title.textContent = "⚔️ PK vs " + pk.friend.name + " · 第 " + (pk.round + 1) + "/5 题 · 比分 " + pk.me + ":" + pk.them;
  area.appendChild(title);
  var opts = document.createElement("div"); opts.className = "options"; area.appendChild(opts);
  var ans = newListenQ(opts, function (right, w) {
    if (right) { pk.me++; addXP(3); } else { enqueueReview(w.hanzi); }
    if (Math.random() < 0.55) pk.them++;
    pk.round++; save(); renderHUD();
    setTimeout(pkNext, 1000);
  });
  speak(ans.hanzi);
}

/* ---------- parent corner ---------- */
function renderParent() {
  var learned = Object.keys(P.learned).length;
  var stats = [
    ["已学词语 Words learned", learned + " / 90"],
    ["复习队列待复习 In review queue", P.review.length],
    ["回家练习标记词 Marked words", P.marked.length],
    ["连续打卡天数 Streak", P.streak + " 天"],
    ["星星余额 Star coins", "⭐ " + P.coins],
    ["成长阶段 Stage", STAGES[stageOf(P.xp)]],
    ["读完的短文 Passages read", Object.keys(P.readDone).length + " / 3"],
    ["PK 战绩 PK record", P.pkWins + " 胜 / " + P.pkGames + " 场"],
    ["打怪胜利 Boss wins", P.bossWins],
    ["总经验 XP", P.xp]
  ];
  var box = $("parentReport"); box.innerHTML = "";
  stats.forEach(function (s) {
    var d = document.createElement("div"); d.className = "stat";
    var b = document.createElement("b"); b.textContent = s[1];
    var l = document.createElement("span"); l.textContent = s[0];
    d.appendChild(b); d.appendChild(l); box.appendChild(d);
  });
  $("chatToggle").checked = !!P.chatEnabled;
}
function initParent() {
  $("chatToggle").addEventListener("change", function () {
    P.chatEnabled = $("chatToggle").checked; save();
    toast(P.chatEnabled ? "聊天岛已开启 Chat on" : "聊天岛已关闭 Chat off");
  });
}

/* ---------- boot ---------- */
function initNav() {
  document.querySelectorAll("[data-goto]").forEach(function (b) {
    b.addEventListener("click", function () { gotoView(b.getAttribute("data-goto")); });
  });
}
document.addEventListener("DOMContentLoaded", function () {
  initNav(); initHatch(); initCheckin(); initCards(); initReview(); initListen(); initMatch(); initBoss(); initReading(); initTV(); initChat(); initParent();
  syncTabs();
  renderProfiles();
  if (currentId && profiles[currentId]) {
    P = profiles[currentId];
    if (P.seed) { showScreen("screen-main"); renderHUD(); gotoView("home"); }
    else showScreen("screen-profiles");
  } else {
    showScreen("screen-profiles");
  }
});
