# 探索雷達 · Exploration Radar (`technique-research`)

一套專為 **Agent Inbox** 設計嘅互動式學習與技術探索 Skill 同手機使用介面：

- **明確叫用先會啟動**：日常對話絕唔會誤觸；只有你經介面點選，或明確輸入 `$technique-research` /「用探索雷達」先會啟動。
- **三種模式，一隻手指切換**：
  - **自動判斷**（輕觸或按住放手）：按問題意圖自動揀最適合嘅探索方式。
  - **技術探索**（按住滑入左邊氣泡）：四部分結構化拆解、比較跨領域定義「好」嘅準則、教埋專業英文術語同可複製嘅 AI 指令。
  - **寓言故事**（按住滑入右邊氣泡）：最上方自動生成一張 2×2 原生向量 SVG 四格漫畫，緊接用五歲小朋友都明嘅現代日常寓言講一個研究所級專業概念，最後再做成人概念解析同兩條檢驗題。
- **獨立對話 Skills 面板**：每個對話各自記住釘選嘅技能，支援 `Add Skill`、拖去右下角「隱藏」同一鍵復原。

---

## 檔案結構

```text
exploration-radar/
├── demo/
│   └── index.html                  # 獨立互動 UI 預覽（免後端，直接用瀏覽器開）
├── skills/
│   └── technique-research/         # 探索雷達 Skill 本體（Codex / Claude Code / Antigravity / OpenCode 通用）
│       ├── SKILL.md
│       ├── agents/openai.yaml
│       └── references/
│           ├── gittins-example.md
│           └── parable-mode.md
├── agent-inbox-ui/                 # Agent Inbox 前端整合模組
│   ├── skills-picker.css           # Skills 面板、扇形模式選單、寓言角色色標樣式
│   ├── skills-picker.html          # 輸入框右上角按鈕、浮動面板、氣泡選單 HTML
│   └── skills-picker.js            # 手勢、每對話獨立釘選、訊息前綴組合邏輯
├── tests/
│   └── radar-picker.mjs            # 自動化驗證測試
├── INSTALL.md                      # 裝入 Agent Inbox 嘅完整步驟
└── README.md
```

---

## 1. 立即試玩使用介面（唔使改任何程式碼）

Clone 落電腦後，直接用瀏覽器（或者手機連線）打開 `demo/index.html`：

```sh
git clone https://github.com/chrischungck028-cell/exploration-radar.git
open exploration-radar/demo/index.html
```

你可以喺預覽入面直接感受：
1. 點輸入框右上角 Skills 圖示（或向左／向上輕拉）打開面板。
2. **長按「探索雷達」**：原地亮起「自動判斷」，手指滑入左邊「技術探索」或右邊「寓言故事」即可切換。
3. 切換頂部三個模擬對話，感受每個對話獨立嘅 Skills 面板同 `Add Skill`／拖拉隱藏／復原手感。

---

## 2. 裝入你自己嘅 Agent Inbox App

### 最快方法：叫你自己嘅 Agent 幫你裝

先將呢個 repo 下載到本機：

```sh
git clone https://github.com/chrischungck028-cell/exploration-radar.git ~/exploration-radar
```

然後喺你嘅 Agent Inbox（指向你嘅 `agent-inbox` 項目資料夾）直接貼呢句俾你嘅 coding agent：

> 請閱讀 `~/exploration-radar/INSTALL.md`，幫我將探索雷達嘅 skill（`skills/technique-research`）同使用介面（`agent-inbox-ui/`）整合入我嘅 `agent-inbox`，整合完後執行 `node tests/radar-picker.mjs` 驗證。

### 手動安裝

如果你想自己手動整合，請參閱 [`INSTALL.md`](INSTALL.md)。

---

## 3. 裝完之後點樣測試？

重新整理你嘅 Agent Inbox 頁面後，可以試以下三個測試：

1. **測試介面手勢**：
   - 點輸入框右上角 Skills 掣 → 長按「探索雷達」→ 滑去左邊 **技術探索** 或右邊 **寓言故事** 放手，確認輸入框上方出現已選技能標籤。
2. **測試「寓言故事」模式**：
   - 揀 **探索雷達 · 寓言故事**，輸入一個領域（例如：`賽局理論` 或 `分散式系統`），睇佢生成四格漫畫、日常寓言、角色色標、概念解析同檢驗題。
3. **測試「技術探索」模式**：
   - 揀 **探索雷達 · 技術探索**，問一個你關心的設計或工程問題（例如：`點樣令手機上嘅長按選單減少誤觸？`），睇佢嘅四部分跨領域分析同可複製 prompt。
4. **測試唔會誤觸**：
   - 唔揀任何技能，直接發送普通訊息，確認探索雷達唔會自動啟動。

---

## 4. 只想單獨用 Skill（唔裝 UI）？

將 `skills/technique-research` 複製到你使用中嘅 coding agent skills 資料夾即可：

- **項目內**：`<你的項目>/skills/technique-research`
- **Codex**：`~/.codex/skills/technique-research`
- **Claude Code**：`~/.claude/skills/technique-research`
- **Antigravity**：`~/.gemini/antigravity/skills/technique-research`

使用時喺對話開頭輸入：
- `$technique-research 探索雷達（自動判斷）`
- `$technique-research 探索雷達（技術探索）`
- `$technique-research 探索雷達（寓言故事）`
