# 蛋蛋中文 · 公开静态版 BUILD NOTES

Built 2026-12-29 (PST) for GitHub Pages. Fully static, zero external dependencies/CDN — works offline once loaded, no account needed to open.

## Files
- `index.html` — all screens/views markup (profile picker, hatching, HUD, 4 islands + parent corner, bottom nav).
- `style.css` — Design D look: game-HUD skeleton + picture-book floating-island skin (sky gradient, thick rounded borders, candy colors), mobile-first responsive, sticky HUD with prominent ⭐ coin counter.
- `words.js` — 90-word bank (30/level × 3, copied from project `words.json`) + 3 original reading passages (《蛋蛋的朋友》《会跑的书包》《月亮邮局》, reused from project files) + full per-character pinyin map.
- `app.js` — all logic. State in localStorage, prefix `ddzz_` (`ddzz_profiles_v1`, `ddzz_current_v1`). Multiple nickname profiles per device; progress persists per device.
- `BUILD-NOTES.md` — this file.

## Features (all implemented)
- **孵化**: nickname profile → random original SVG cartoon creature (seeded generator: body color/shape, 1–3 eyes, 4 antenna types, patterns; NOT human/animal/Oinnu/Ainnu) → 3 re-rolls → name it → personality （元气/温柔/搞怪）.
- **成长**: six-stage road exactly 蛋 → 灵兽 → 幻兽 → 圣兽 → 神兽 → 星兽， XP thresholds 0/100/300/600/1000/1500; evolution triggers on threshold crossing (verified), milestone gifts auto-claimed, star wallet, 8-item dress-up shop (learning-earned stars only), inventory + equip (equipped items render on the monster SVG).
- **学习岛**: 90-word flashcards by level with 我学会了 (+10⭐/+12XP), daily tasks + check-in (streak), daily review queue （记得/没记住， forgot re-queues, wrong answers from all games auto-enqueue), 听音选字 (5+ rounds, auto-advance), 汉字拼音配对， 打怪闯关 boss battle (HP bars, 3-combo crit ×2, counterattacks), reading (tap char = TTS + pinyin bar; 标记模式 tap = mark unknown → 回家练习 with pinyin/speak/✔会了）.
- **老师电视台**: 《老师的第一课》 6-line sample, tap-a-line or play-all with line highlighting + zh-CN TTS; placeholder frame for the real teacher video.
- **聊天岛**: WeChat-style conversation list → bubble threads; 6 demo friends each with their own distinct monster avatar (list/bubbles/leaderboard); sentence cards behind ＋ button; simulated friend replies; contact-info blocking (phone/email/WeChat/QQ keywords) in chat AND message board with warning; message board (persisted per profile); friend PK （听音选字 5-round duel vs simulated friend, wrong words → review queue, win +20⭐/draw +12/participation +6, XP synced), weekly leaderboard including the player.
- **家长角**: report computed from real local data (words learned, review queue, marked words, streak, coins, stage, passages read, PK record, boss wins, XP), chat on/off switch (actually disables 聊天岛）, delete-profile.
- **安全**: all user-entered text rendered via textContent / escaped — no innerHTML with raw user input. TTS via Web Speech API (zh-CN), try/catch guarded, fails silently.

## Self-check results
- `node --check app.js` ✅, `node --check words.js` ✅.
- Element-ID audit (scripted): 97 `$("…")` references in app.js vs 110 static IDs in index.html — **0 missing** (6 `tvLine*` IDs are created dynamically by design); all 6 view IDs and all render functions present.
- Logic smoke test (Node, DOM-stubbed): word bank 90 = 30/30/30 ✅; every non-punctuation character in all 3 passages has a pinyin entry ✅; stageOf boundaries 0/99/100/300/600/1000/1500/9999 → 0/0/1/2/3/4/5/5 ✅; 8 seeds → 8 distinct monster SVGs ✅; egg-stage & equipped-crown rendering ✅; esc() escapes `<>&"'` ✅; contact blocking catches phone/email/微信， passes clean text ✅; evolution to 星兽 with +1600 XP claims all 5 milestone gifts ✅; review-queue dedup ✅.
- Bugs found & fixed during self-check: (1) game initializers ran before any profile existed and would crash on null profile → `learnedWords()` null-guarded; (2) single large XP gain skipped intermediate milestone gifts → gifts now claim all thresholds ≤ current XP; (3) toast null-guard added.

## Known gaps / by-design limits
- Data is per-device localStorage only — no cross-device sync, no central teacher dashboard (matches the agreed pilot trade-off).
- Chat friends/PK opponents are simulated locally (no real networking in a static site).
- Teacher TV is a TTS placeholder until the real recording is available; there is a clearly marked slot in the TV view.
- No headless-browser click-through test was available in this environment; verification was syntax + ID audit + logic smoke tests.
