# Agent Inbox 整合指南（探索雷達 Skill + 使用介面）

本指南適用於將 **探索雷達 (`technique-research`)** 嘅 Skill 同前端使用介面整合入你自己嘅 `agent-inbox` 項目。

---

## Step 1：安裝 Skill 檔案

將本 repo 嘅 `skills/technique-research` 複製到你嘅 `agent-inbox/skills/`（以及其他你想共用嘅全域 skills 目錄）：

```sh
mkdir -p ~/agent-inbox/skills
cp -R skills/technique-research ~/agent-inbox/skills/technique-research
```

可選：同時安裝到本機 agent 全域目錄，等其他項目都可以用：

```sh
# 按你有用嘅 agent 選擇執行
mkdir -p ~/.codex/skills && cp -R skills/technique-research ~/.codex/skills/
mkdir -p ~/.claude/skills && cp -R skills/technique-research ~/.claude/skills/
mkdir -p ~/.gemini/antigravity/skills && cp -R skills/technique-research ~/.gemini/antigravity/skills/
```

---

## Step 2：加入 CSS（`public/index.html`）

將 `agent-inbox-ui/skills-picker.css` 嘅內容加入 `public/index.html` 嘅 `<style>` 區塊：

1. `--c1`～`--c4` 變數加入淺色 `:root` 同深色 `@media (prefers-color-scheme: dark) :root`，並加入 `.cname` 樣式（用於寓言模式嘅角色低飽和色標 `[短髮姐姐](#c1)`）。
2. 加入 `#skillChipBar`、`#skillPull`、`#skillToastWrap`、`#skillMenu`、`#skillFan`、`.skillGrid`、`.skillGhost` 相關樣式。
3. 確認 `.messageBox` 有 `position: relative;` 同右邊預留空間（例如 `#msg { padding-right: 42px; }`）以免文字同 `#skillPull` 圖示重疊。

---

## Step 3：加入 HTML 標記（`public/index.html`）

參考 `agent-inbox-ui/skills-picker.html`：

1. 喺 `#v-detail` 內、`#body` 正上方加入 `#skillToastWrap`（提示條與一鍵復原掣）。
2. 喺 `.dock > .card` 內加入 `#skillMenu`（包含 `#skillGrid`、`#skillFan`、`#skillLib`、`#skillPlace`）、`#skillChipBar`，並喺 `.messageBox` 內 `#msg` 旁邊加入 `#skillPull` 按鈕。

---

## Step 4：加入 JS 與整合掛鉤（`public/index.html`）

將 `agent-inbox-ui/skills-picker.js` 嘅 `const skillsPicker = (() => { ... })();` 貼入 `public/index.html` 嘅 `<script>`，並接上以下 5 個位置：

### 4.1 Markdown 角色色標渲染（`marked` renderer）

喺 `marked.use({ ..., renderer: { link: (href, title, text) => { ... } } })` 最前面加上：

```js
const cm = /^#c([1-4])$/.exec(href || "");
if (cm) return `<span class="cname c${cm[1]}">${text}</span>`;
```

### 4.2 切換對話時同步面板

喺打開／切換對話（`openBox` 或 `renderDetail`）時呼叫：

```js
skillsPicker.sync();
```

離開對話或返回清單時呼叫：

```js
skillsPicker.close();
```

### 4.3 發送訊息時組合 Skill 前綴（保留草稿、失敗時還原）

喺發送訊息（`send()`）邏輯中：

```js
const keepSkill = skillsPicker.active();
const text = skillsPicker.compose(bodyText);
skillsPicker.clear(chat);
// ... 送出失敗時還原：
// if (keepSkill) skillsPicker.restore(chat, keepSkill);
```

### 4.4 開新對話時承接釘選設定

喺新 session 建立成功、取得新 `key` 時：

```js
if (r.key) skillsPicker.seed(r.key, bk);
```

### 4.5 手機滑動返回手勢防衝突

喺水平滑動返回（swipe-back）嘅 `e.target.closest(...)` 排除清單中加入 `#skillChipBar, #skillMenu, #skillPull`。

---

## Step 5：複製測試並驗證

將 `tests/radar-picker.mjs` 複製到你嘅 `agent-inbox/tests/`，再執行：

```sh
cp tests/radar-picker.mjs ~/agent-inbox/tests/radar-picker.mjs
cd ~/agent-inbox
node tests/radar-picker.mjs
```

見到 `PASS` 即表示：
- `skills/technique-research/agents/openai.yaml` 已正確設為 `allow_implicit_invocation: false`
- `public/index.html` 語法正確
- 探索雷達長按「自動判斷」、左右模式切換、防誤觸拖拉隱藏、一鍵復原、以及訊息前綴組合全部正常運作。

---

## 自訂更多 Skills（可選）

如果你想喺面板入面加入自己嘅其他本地 skills，可以編輯 `public/index.html` 入面 `skillsPicker` 嘅 `CATALOG` 陣列，按同一格式加上新項目即可。
