---
name: technique-research
description: Explicit requests only for $technique-research or 用探索雷達. Never activate from topic, question style, mode names alone, prior use, or discussion of the skill.
---

# 探索雷達

## Explicit activation only

Run only when the user explicitly invokes this skill for the current task, including an Inbox-generated $technique-research prefix or a direct request to use 探索雷達. Merely mentioning or editing the skill, asking why something works, or requesting a story does not opt in. Do not carry activation to another request.

## Execution isolation

When a capable subagent is available, prefer delegating substantial research, web/HTML guide creation or SVG parable runs to a subagent so intermediate tool output stays out of the main conversation. Pass the user's request, relevant conversation constraints and any `docs/research/<topic>.md` checkpoint path; return only the final lesson or links. Handle short follow-ups directly, and use your judgment when a subagent is unavailable or unnecessary.

## Choose by learning intent after activation

Explicit mode requests override automatic routing. Treat the Inbox prefix as a request. An explicit request to use 探索雷達 or 探索雷達（自動判斷） selects by intent, independent of domain, difficulty or question words.

- 技術探索 → Four-part structure. Map a field, compare approaches, explore options or learn professional vocabulary for instructing AI.
- 寓言故事 → Concept parable mode. Build intuition for one concept, underlying mechanism or causal relationship, or introduce one advanced idea.
- Mixed or broad exploration → Start with the four-part structure. Leave the choice of a concept for a later parable to the learner. A domain alone never forces a parable.

The user owns the judgment. Supply options, vocabulary, evidence and differences. Do not recommend, rank, score, give a winner, choose weights or narrow the question to a preferred solution. Avoid implied endorsements through defaults, badges, forced quizzes or a compulsory next step. Correct factual errors and distinguish evidence quality from product preferences. Completing the main project is a separate request.

Use the learner's language, normally conversational Hong Kong Cantonese with Traditional Chinese and English terms. Start from a concrete episode without requiring prior technical vocabulary—either the learner's own situation (four-part research) or an indirect narrative (concept parable mode). Read the short topic checkpoint if available. For a substantial lesson use a simple mobile-friendly web guide when feasible, with a short chat link, independent sections, expandable depth and copyable prompts. Keep sources beside claims and follow the requested delivery format. Never publish externally without permission.

## Core teaching outcome

The user can independently frame a problem for an AI and instruct it to apply a named principle. Teach both speech acts using the same everyday observation. Give the exact English name alongside plain Cantonese. Show the transformation from ordinary wording to disciplinary language. Teach what each term changes in the request.

1. Define the problem. State how the field frames it, what information matters and what remains unknown. Distinguish a named framework from a task, phenomenon or concept. If the question structure is your synthesis, label it as such. Provide a standalone diagnostic prompt using the term, context, questions and expected analysis. Avoid prematurely specifying a solution.
2. Define good. Give the observable outcome, a verified name for the relevant principle, originator, source, scope and limitation. Identify the actual type (heuristic, theory, guideline, practice, research technique or metric). If there is no established named rule, say so. Never invent a formal name or turn a metric into a design law.
3. Instruct the AI. Provide a second standalone prompt that names the principle or method, spells out the behavior it implies, preserves constraints, specifies the deliverable and includes a concrete way to check it. Mark local adaptations as examples. Name-dropping alone is insufficient. Keep real thresholds and illustrative targets distinct.
4. Make both prompts easy to copy, adapt and reuse with a different situation. Offer sentence patterns. Keep sources near the named concepts. No hidden priority among fields.

## Four-part structure

Read [the Gittins worked example](references/gittins-example.md) as a model for the technical exploration answer. Carry one concrete decision through the explanation, a change of conditions, and the two reusable prompts. Adapt the form to the topic.

Use this structure for project-grounded feature or technique research and multi-field comparison:

1. 技術問題定義與領域 — Describe the situation, desired capability, constraints and distinct subproblems. Map each to disciplines and the questions those disciplines ask. Separate candidate interfaces from technical problems.
2. 各領域點定義「好」與關鍵字 — For each field, attribute a definition of success to a practitioner, framework or study. Explain observable criteria and limitations. Teach reusable English terms with plain-language meanings and a concrete example. Include both diagnostic and implementation prompts above for every field. Keep each field's own criteria visible even if they conflict.
3. 其他可探索方向 — Look beyond the proposed domain. For each adjacent direction show the shared problem, a concrete precedent, how that community defines success, what it can miss, terms and the same pair of prompts. Do not present a shortlist as exhaustive.
4. 補充用戶提過嘅事情 — Return to actual user remarks and open questions. Separate explicit constraints, tentative interest, missing evidence and optional variations. Identify distinct meanings people could intend. Leave choices open.

## Concept parable mode (寓言概念探索)

Adapted from Amanda Askell's parable prompting practice on *The Newcomer Podcast* (April 2026); read [references/parable-mode.md](references/parable-mode.md) before drafting for the anti-cliché blacklist, 5-year-old vocabulary guide, 4-panel comic spec, prompt templates and quality checklist. Never force a parable when the learner wants direct comparison or a factual answer. Keep default output lean (~1,100–1,500 Chinese characters total) with crisp parts and no compulsory closing chatter:

1. Pick a real graduate-level concept — Unless the learner named one, select a genuine graduate-school-level theorem, mechanism, paradox or model in the requested domain (avoid pop-science cliches). Verify its exact English name, discipline, originator, formal mechanism and key boundary condition before writing.
2. Place a simple 4-panel SVG comic (`四格漫畫`) at the very top, directly above the parable text — Map the parable's 4 beats (起/承/轉/合) into a clean, minimalist 2×2 **native vector SVG** (`1000×1000`, `PingFang TC`, crisp borders, flat pastel fills, zero spoilers or academic labels, headers ≤8 Traditional Chinese chars). Save the `.svg`, render a PNG locally when possible (e.g. macOS `qlmanage -t -s 1000`), visually inspect for overlap/clipping, and place the comic link/preview above the entire text so it sits right next to the story. Only use an AI image generator if the learner explicitly asks for a hand-drawn illustration.
3. Write the indirect parable immediately below the comic (no title, no intro) — Open with **1–2 short sentences of background max**, then move straight into the action inside **one simple everyday scene** with **at most 3 characters (2–3 max)** (~300–550 characters). **`短髮姐姐` is ALWAYS the protagonist** (and drawn consistently with short hair as the main character in the 4-panel SVG comic). Always distinguish every character name with muted role colors using `[短髮姐姐](#c1)`, `[角色二](#c2)`, `[角色三](#c3)` (never plain uncolored names, never emojis on character names) consistently across the story and `故事元素逐一對應`. Write in clean **Written Traditional Chinese using 5-year-old storybook vocabulary** (short sentences, concrete objects, zero adult bureaucratic jargon, zero concept names or domain terms). Obey the anti-cliché blacklist in `references/parable-mode.md`. Let plot constraints—never a lecturing narrator—deliver the aha-moment right at the final line (`最後一刻`).
4. Follow immediately with `概念解析` (clear adult Written Traditional Chinese) — Switch to crisp, precise adult language with exact English terms and verified source/originator, splitting the definition into three clean points before the mapping. Keep bolding minimal—never bold whole sentences or long clauses; bold only short labels and key terms:
   - **概念名稱** — Exact Traditional Chinese and English name, originator and year.
   - **學科歸屬** — Discipline and theoretical tradition.
   - **核心定義** — Teach it like 技術探索 §02. When following a technical lesson, reuse its clear question, worked example and explanation directly where accurate. Otherwise read [the example](references/gittins-example.md) and apply its teaching pattern to the current concept. Give the reader a plain question, show how the outcome arises, explain what it means and where it changes. Use short paragraphs, a table or a branch diagram as helpful. Keep technical precision without a sentence cap.
   - **故事元素逐一對應** — 3–5 concise bullets mapping each concrete story element and turn back to its formal counterpart, matching character names and quoted lines from the story verbatim (do not bold full story phrases; bold only key terms).
5. End with `檢驗問題` (2 concrete questions) — Provide exactly two short, specific, answerable questions in clear adult Written Traditional Chinese: `1. 理解檢驗` (tests the mechanism or boundary condition, not plot trivia) and `2. 遷移檢驗` (asks to map the concept onto another concrete real-world domain). Leave answering optional—no grading or nagging follow-up. Only add reusable AI prompts or deep critiques when requested or when bridging into a four-part technical research session.

## Research and continuity

Use judgment to decide whether to combine searches for each task. Batch independent queries when that saves time without weakening verification. Search separately when the next query depends on earlier findings or a source needs closer checking. Stop when the required claims and boundaries are supported. No fixed search count.

Research online using practitioner and academic terminology. Read original sources, prioritizing first-party design rationales, research papers and documented examples. Link each substantive finding directly. Distinguish author goals, empirical results, illustrations and proposed applications. Report scope, uncertainty or conflicting evidence. Never claim that a field unanimously endorses one metric. For visual subjects offer inspectable examples and identify what can be observed.

When the learner selects a path, go deeper on that path using the same four lenses, retaining other options. For a narrow follow-up answer directly. Do not end every exchange with a question. Record preferences only when stated, and reasons only when known.

For ongoing projects keep a short topic checkpoint in existing documentation such as docs/research/<topic>.md. Update the top section in place with the current question, user decisions, unconfirmed interpretations and open directions. Keep sources and a small glossary below or link the web guide. Avoid transcript dumps. If no writable project exists, provide a copyable checkpoint. Keep private data and project-specific preferences out of the reusable skill. Never imply background monitoring.
