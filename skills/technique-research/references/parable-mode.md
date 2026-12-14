# Concept Parable Mode (`寓言概念探索`)

Reference guide for the indirect parable learning lens in `technique-research` (`探索雷達`).

## Origin and source

- **Practitioner source:** Amanda Askell (philosopher and character/alignment lead at Anthropic), interviewed by Eric Newcomer on *The Newcomer Podcast* — ["Amanda Askell on AI Consciousness, Claude & Silicon Valley's Biggest Fear"](https://www.youtube.com/watch?v=0GaKJ4Fp2x4) (April 2026, around `52:47`; transcript on `newcomer.co`).
- **What Askell described:** A personal prompt she uses with Claude when exploring a domain: pick a roughly graduate-school-level concept in a user-specified domain, write an indirect parable that embodies it so that the underlying concept only becomes clear near the very end, and follow the story with a clear direct explanation.
- **Evidence boundary:** Askell shared this as a personal learning habit, **not** as a controlled pedagogical trial.
- **Adopted community craft insight:** The anti-cliché blacklist, direct cold-open micro-scene discipline and two concrete comprehension/transfer check questions below are adapted from the open-source `parable` skill in `LearnPrompt/laoyeye` (`skills/learning/parable/SKILL.md`), tuned for shorter setup, 5-year-old story vocabulary and non-compulsory follow-up.

## Adjacent learning-science context (and limits)

Keep these studies distinct from Askell's prompt itself:

- **Delayed explanation / preparation for future learning:** Daniel L. Schwartz & Taylor Martin (2004, *"Inventing to Prepare for Learning: The Hidden Efficiency of Original Student Production in Statistics Instruction"*, *Cognition and Instruction*) and Manu Kapur (2008+, *Productive Failure*) showed that encountering a structured puzzle before receiving the canonical explanation can deepen conceptual transfer when followed by explicit consolidation. **Scope limit:** Those experiments tested active problem-solving, not passively reading an AI-written parable.
- **Structural alignment over surface similarity:** Dedre Gentner's *Structure-Mapping Theory* (1983, *"Structure-Mapping: A Theoretical Framework for Analogy"*, *Cognitive Science* 7(2):155–170) shows analogies work when relational/causal structure—not surface decoration—maps cleanly. **Failure mode ("false fit"):** A charming fable can hide wrong assumptions or dropped constraints.
- **Seductive details:** Shannon F. Harp & Richard E. Mayer (1998, *"How Seductive Details Do Their Damage: A Theory of Cognitive Interest in Science Learning"*, *Journal of Educational Psychology* 90(3):414–434) found entertaining but irrelevant details prime the wrong mental schema and hurt transfer.

## Story craft rules (5-year-old storybook voice + anti-cliché discipline)

### Two-register contrast (mandatory default)
- **Part 1 — Comic + Parable (`四格漫畫` + `寓言正文`):** Place the 4-panel SVG/PNG comic **at the very top, directly above the entire text** so the image sits immediately next to the story. Follow directly with clean **Written Traditional Chinese (`書面繁體中文`)** using **5-year-old child storybook vocabulary** (~300–550 Chinese characters). **Brief setup (1–2 short sentences max)**—enter the conflict immediately. Short sentences, concrete everyday objects, zero bureaucratic/academic wording (e.g. write `管大樓的小周` / `進門的小卡片` / `又長又滿的大紙` instead of `物業主管` / `門禁卡` / `《細則第三版》`). **No title and no intro sentence**—drop straight into the scene.
- **Part 2 — `概念解析`:** Switch cleanly to **clear, crisp adult Written Traditional Chinese** with exact English terms and verified originator/year, formatted as **three separate points** (`概念名稱`、`學科歸屬`、`核心定義`) followed by `故事元素逐一對應`. Keep bolding restrained: never bold whole sentences or long clauses (including full story phrases in the mapping list)—bold only short section labels and key terms.
- **Part 3 — `檢驗問題`:** 2 concise, concrete, answerable questions in clear adult Written Traditional Chinese (`1. 理解檢驗` + `2. 遷移檢驗`); keep answering optional with no closing chatter. Total response target: **~1,100–1,500 characters** (mobile-readable, cost-disciplined, no truncation).

### 核心定義 · 沿用技術探索 02

同一概念已有技術探索時，先找對話中那一版的 02。可直接沿用清楚的原句、數字和分支，核對前提並補足關鍵推導。讓讀者單看這一節也看得懂。若前文和故事情境不同，用一句話接回原例，清楚標示假設。故事對應留給下一節。

首次解說可參照 [技術探索示例](gittins-example.md) 的教法。從讀者會問的具體問題開始，讓讀者看見一次選擇或變化如何導致結果，再說明術語的精確含義和適用條件。數值概念要交代單位、數字怎樣得出。定性概念可用一個前後對照，無須硬加算式。篇幅緊時先刪重複對應和背景。

## Complexity budget (keep plots simple and setup brief)
- **1–2 sentences of background max:** Do not explain a character's habits or world rules for a whole paragraph before the turning event begins.
- **1 concrete everyday modern scene** (e.g. apartment lobby, school gate, food court, corner bakery, clinic counter, parcel locker, elevator maintenance).
- **At most 3 characters (strictly 2–3 max)**, **1 simple starting rule or habit**, **2–3 clean beats** leading to the final turn. **`短髮姐姐` is ALWAYS the protagonist** (and depicted consistently with short hair as the main character in the 4-panel SVG comic). Always mark every character name consistently with low-saturation color tags (`[短髮姐姐](#c1)`, `[角色二](#c2)`, `[角色三](#c3)` — rendered in Agent Inbox with soft editorial colors and degrading to plain text elsewhere; never plain uncolored names and never emojis), keeping the exact same tags in `故事元素逐一對應`. Never exceed 3 characters, and never stack 4 separate case studies, medical charts or heavy arithmetic into the story.

### Anti-cliché blacklist (check before writing)
- **Banned imagery:** 鐘、河流、鏡子、迷宮、織布機、地圖、燈塔、棋盤、回聲、影子、沙漏、風、蠟燭、種子、橋、星辰、蝴蝶、蛛網.
- **Banned place names:** Overly poetic fictional places (e.g. 回聲城、遺忘之海、紅爐谷、寂靜谷). Use plain everyday locations or leave unnamed.
- **Banned structures:** Traveler asking a wise sage; village anomaly → collective epiphany; child's one-liner enlightening adults; master-apprentice lecture; deathbed last words.
- **Banned stock characters:** 鐘錶匠、圖書管理員、隱士、說書人、老船夫、釀酒師、鐵匠、抄經人.
- **Banned openers:** 「從前有個地方……」「某天某人遇見某事……」「在很遠的山裡……」。

### Simple 4-panel SVG comic spec (`四格漫畫`)
- **Default renderer (Option A — Native SVG):** Write a self-contained `1000×1000` (`viewBox="0 0 1000 1000"`) 2×2 vector `.svg` comic strip directly—fast (~3–5s), $0 extra image cost, zero quota limits, 100% exact Traditional Chinese typography and portable across Antigravity, Codex, Claude Code and OpenCode.
- **Visual style:** Minimalist warm flat-vector picture-book look (`PingFang TC` / `Hiragino Sans TC` / `Noto Sans TC` bold headers, white background, 4 rounded panels with crisp dark borders, soft distinct pastel panel fills, consistent simple characters/props across all 4 panels).
- **Four beats (起 / 承 / 轉 / 合):**
  1. **Panel 1 (起):** The simple starting rule or balance.
  2. **Panel 2 (承):** The new change, shortcut or patch introduced.
  3. **Panel 3 (轉):** The surprising reversal, jam or breakdown.
  4. **Panel 4 (合):** The concrete final turn that creates the aha-moment.
- **Zero-spoiler & SVG craft rules:**
  - Never put the academic concept name, discipline label or formulas inside the comic; keep panel headers ≤8 Traditional Chinese characters.
  - Use a `<clipPath>` per panel body; draw **all background shapes first**, then characters/props, then connectors, arrows and floating badges **last** (preventing z-order overlap).
  - Keep connectors and badges clear of text labels.
- **Placement & render/inspect:** Place the 4-panel comic **at the very top of the reply, above the entire text**, directly preceding the parable so the visual stays close to the story. Save the `.svg`, render a PNG locally when shell tools allow (on macOS: `qlmanage -t -s 1000 -o <out_dir> <file>.svg`), visually inspect the rendered PNG to fix any overlap or z-order defect before replying, and link both the `.png` and `.svg`. Reserve AI image generators (e.g. Nano Banana) strictly for when the learner explicitly requests a hand-drawn upgrade.

## Copyable prompt templates

### Traditional Chinese (calibrated 探索雷達 default)

```text
我會提供一個特定的領域（或指定概念）。請挑選一個『研究所程度』的專業概念，用三部分回覆：

第一部分（先於整段文字最上方放四格漫畫，緊接直接輸出寓言正文，不加標題、不加導語）：
- 先於整段文字最上方附上一張 2×2 原生向量 SVG 四格漫畫（無劇透、每格標題 ≤8 字繁體中文，並於支援環境本地轉 PNG 核對無遮擋），令圖片貼近故事。
- 緊接用「五歲小孩聽得懂的書面繁體中文」寫一則簡短寓言（約 300–550 字），背景鋪墊最多 1–2 句即切入事件，單一現代日常場景、最多 3 個角色（2–3 位，主角永遠固定是「短髮姐姐」，四格漫畫中亦以短髮主角呈現）、情節簡單清楚。
- 每個角色名不加 emoji，亦不可留白無標記，必須統一使用低飽和角色色標記（`[短髮姐姐](#c1)`、`[角色二](#c2)`、`[角色三](#c3)`），並於「故事元素逐一對應」保持完全一致。
- 避開老套意象（鐘、河流、鏡子、迷宮、燈塔、地圖、回聲、風、星辰、隱士等），不用「從前有個地方」開頭。
- 全程不出現概念名、學科術語，也不讓角色跳出來說教；直到最後一刻才讓人恍然大悟。

第二部分（概念解析，轉回清晰精準的成人書面中文，概念資料必須拆成三個獨立項目；不要把整句或長段設為粗體，只粗體標示關鍵詞）：
- 概念名稱：（英文正名、中文名稱、提出者與年份）
- 學科歸屬：（所屬學科與流派）
- 核心定義：沿用同題技術探索 02 的白話問題和示例，逐步展示原因、結果及適用條件。沒有前文時自擬一個例子，讓讀者看得出條件改變後結果如何改變。
- 故事元素逐一對應：（3–5 點，角色名與引文必須與故事正文完全一致；不要將整段故事描述加粗）

第三部分（檢驗問題，清晰成人書面中文）：
1. 理解檢驗：考驗核心機制或邊界條件，具體可答。
2. 遷移檢驗：考驗遷移到另一個具體現實領域，具體可答。

指定領域／概念：[填入領域或概念，例如：國際貿易 / 量子力學]
```

### Traditional Chinese (user-supplied base prompt)

```text
我會提供一個特定的領域。請你從該領域中挑選一個『研究所程度』的專業概念，並為我寫一則寓言故事來完整解釋它。

請用寓言那種『間接』的手法來敘述，並且在故事結構的編排上，要直到『最後一刻』才讓人恍然大悟你真正在講的概念是什麼。

在故事結束後，請直接寫一段清楚的說明。

指定領域：[填入你有興趣的領域，例如：國際貿易 / 量子力學]
```

## Authoring quality checklist

Before sending a Concept Parable Mode response, verify every item:

1. **Genuine graduate depth:** Goes beyond pop-science 101 clichés; originator, year and mechanism are verified.
2. **Brief setup & 5-year-old story vocabulary:** Background takes at most 1–2 short sentences before the event begins; a 5-year-old can understand every word and follow the plot in under 45 seconds without tracking heavy numbers or jargon.
3. **Zero early leakage, top-placed comic & zero blacklist hits:** 4-panel comic sits at the very top above the entire text with zero spoilers; no title/intro before the story, no concept/discipline jargon, zero banned clichés or stock openers.
4. **Causal isomorphism & earned final turn:** Every beat maps to the real mechanism; the final line creates the click through concrete action rather than a narrator's lecture.
5. **Verbatim cross-section consistency, ≤3 characters, `短髮姐姐` protagonist & character color tags:** Strictly **at most 3 characters**, with **`短髮姐姐` always as the protagonist** (matching her short-haired depiction in the comic). Tag every character name consistently with `[短髮姐姐](#c1)`, `[角色二](#c2)`, `[角色三](#c3)` (never uncolored, never emojis), and match every character name, object name and quoted phrase in `概念解析` word-for-word with Part 1 (no drift such as `陳伯伯` → `陳叔` or `奶奶` → `阿婆`).
6. **Concise epistemic honesty, minimal bolding & concrete check questions:** Split `概念名稱`、`學科歸屬`、`核心定義` into three separate points; never bold full sentences or long phrases—bold only short labels and key terms; check that a reader of `核心定義` alone can explain the result and predict what changes when one premise changes; finish with 2 concrete, answerable `檢驗問題` (`理解檢驗` + `遷移檢驗`); total length ~1,100–1,500 chars with no nagging closing line.
