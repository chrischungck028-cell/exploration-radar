// Exercise the Exploration Radar Skills picker without contacting an agent or writing a real draft.
// Works both inside the standalone exploration-radar repo (tests agent-inbox-ui/skills-picker.js)
// and after installation inside agent-inbox (tests public/index.html).
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";

const read = name => readFileSync(new URL("../" + name, import.meta.url), "utf8");
const hasInboxHtml = existsSync(new URL("../public/index.html", import.meta.url));

// 1. Explicit-only invocation metadata for Exploration Radar
assert.match(
  read("skills/technique-research/agents/openai.yaml"),
  /policy:\s+allow_implicit_invocation: false/
);

let pickerSrc = "";
if (hasInboxHtml) {
  const html = read("public/index.html");
  new vm.Script(html.split("<script>")[1].split("</script>")[0]);

  // Icon-only Skills trigger (no visible text label inside button)
  const pullInner = html.split('id="skillPull"')[1].replace(/^[^>]*>/, "").split("</button>")[0];
  assert.equal(pullInner.replace(/<[^>]+>/g, "").trim(), "");

  const start = html.indexOf("const skillsPicker =");
  assert.ok(start >= 0, "skillsPicker not found in public/index.html");
  const end = html.indexOf("return { sync, close, active, clear, restore, compose, seed };\n})();", start);
  assert.ok(end > start, "skillsPicker IIFE end not found in public/index.html");
  pickerSrc = html.slice(start, end + "return { sync, close, active, clear, restore, compose, seed };\n})();".length);
} else {
  const htmlSnippet = read("agent-inbox-ui/skills-picker.html");
  const pullInner = htmlSnippet.split('id="skillPull"')[1].replace(/^[^>]*>/, "").split("</button>")[0];
  assert.equal(pullInner.replace(/<[^>]+>/g, "").trim(), "");
  pickerSrc = read("agent-inbox-ui/skills-picker.js");
}

// Lightweight DOM + storage harness for the skillsPicker IIFE
const storage = new Map();
const listeners = {};
const byIdMap = new Map();
const makeClassList = () => {
  const s = new Set();
  return {
    add(...a) { a.forEach(x => s.add(x)); },
    remove(...a) { a.forEach(x => s.delete(x)); },
    toggle(k, f) { const on = f === undefined ? !s.has(k) : !!f; on ? s.add(k) : s.delete(k); return on; },
    contains(k) { return s.has(k); },
  };
};
function makeEl(id = "", rect = { left: 0, right: 80, top: 0, bottom: 70, width: 80, height: 70 }) {
  const el = {
    id, hidden: false, style: { setProperty(k, v) { this[k] = v; } }, dataset: {}, attrs: {}, children: [], _inner: "",
    classList: makeClassList(),
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return this.attrs[k]; },
    setPointerCapture() {}, focus() {}, remove() {}, contains(t) { return t === this || this.children.includes(t); },
    getBoundingClientRect() { return this._rect || rect; },
    replaceChildren(frag) {
      this.children = frag.children || [];
      byIdMap.delete("radarTile"); byIdMap.delete("addSkillTile");
      this.children.forEach((c, i) => {
        c._rect = { left: 100 + i * 84, right: 180 + i * 84, top: 500, bottom: 570, width: 80, height: 70 };
        if (c.id) byIdMap.set(c.id, c);
      });
    },
    querySelector(sel) {
      if (sel === "span") return { textContent: "" };
      return this.children.find(c => (sel.startsWith("#") && c.id === sel.slice(1))) || null;
    },
    querySelectorAll(sel) {
      if (sel === ".dragging-src") return this.children.filter(c => c.classList.contains("dragging-src"));
      if (sel === "[data-inspect]") return this._rows || [];
      return this.children;
    },
    get innerHTML() { return this._inner; },
    set innerHTML(v) {
      this._inner = String(v);
      const chipMatch = this._inner.match(/id="activeSkillChip"/);
      if (chipMatch) byIdMap.set("activeSkillChip", makeEl("activeSkillChip"));
      const rows = [...this._inner.matchAll(/data-inspect="([^"]+)"/g)].map(m => ({ dataset: { inspect: m[1] } }));
      if (rows.length) this._rows = rows;
    },
    set textContent(v) { this._text = String(v); },
    get textContent() { return this._text || ""; },
  };
  if (id) byIdMap.set(id, el);
  return el;
}

const fanLeft = makeEl("", { left: 100, right: 184, top: 430, bottom: 470, width: 84, height: 40 });
fanLeft.dataset.mode = "技術探索";
const fanAuto = makeEl("", { left: 195, right: 275, top: 382, bottom: 412, width: 80, height: 30 });
fanAuto.dataset.mode = "自動判斷";
const fanRight = makeEl("", { left: 286, right: 370, top: 430, bottom: 470, width: 84, height: 40 });
fanRight.dataset.mode = "寓言故事";

const skillPull = makeEl("skillPull");
const skillMenu = makeEl("skillMenu", { left: 100, right: 380, top: 494, bottom: 576, width: 280, height: 82 });
skillMenu.hidden = true;
const skillGrid = makeEl("skillGrid");
const skillFan = makeEl("skillFan");
skillFan.hidden = true;
skillFan.querySelectorAll = () => [fanLeft, fanAuto, fanRight];
const skillChipBar = makeEl("skillChipBar"); skillChipBar.hidden = true;
const skillLib = makeEl("skillLib"); skillLib.hidden = true;
const skillLibList = makeEl("skillLibList");
const skillLibBack = makeEl("skillLibBack");
const skillPlace = makeEl("skillPlace"); skillPlace.hidden = true;
const skillPlaceBack = makeEl("skillPlaceBack");
const skillPlaceTitle = makeEl("skillPlaceTitle");
const skillPlaceInfo = makeEl("skillPlaceInfo");
const skillOptPanel = makeEl("skillOptPanel");
const skillOptLocal = makeEl("skillOptLocal");
const skillToast = makeEl("skillToast"); skillToast.hidden = true;
const skillToastText = makeEl("skillToastText");
const skillUndo = makeEl("skillUndo"); skillUndo.hidden = true;
const vDetail = makeEl("v-detail", { left: 0, right: 390, top: 0, bottom: 844, width: 390, height: 844 });
const msg = { value: "  保留草稿\n第二行  ", disabled: false, readOnly: false, focus() {} };

let activeBox = "demo/chat-a";
const env = {
  $: id => byIdMap.get(id) || (id === "msg" ? msg : null),
  boxKey: () => activeBox,
  localStorage: {
    getItem: k => storage.has(k) ? storage.get(k) : null,
    setItem: (k, v) => storage.set(k, String(v)),
    removeItem: k => storage.delete(k),
  },
  document: {
    documentElement: { clientWidth: 390 },
    body: { appendChild() {} },
    createDocumentFragment: () => ({ children: [], appendChild(c) { this.children.push(c); } }),
    createElement: () => makeEl(),
    addEventListener(type, fn) { listeners[type] = fn; },
  },
  window: { addEventListener() {} },
  setTimeout: () => 1,
  clearTimeout() {},
  rec: null, micDone: null, sending: false, composing: false,
};

vm.runInNewContext(pickerSrc + "\nthis.__picker = skillsPicker;", env);
const picker = env.__picker;

// 1. Default grid for a fresh chat has ONLY 探索雷達 + Add Skill
assert.deepEqual(skillGrid.children.map(c => c.id || c.dataset.skill), ["radarTile", "addSkillTile"]);

// 2. Open picker via pull slide gesture
skillPull.onpointerdown({ isPrimary: true, button: 0, pointerId: 1, clientX: 360, clientY: 700 });
skillPull.onpointermove({ pointerId: 1, clientX: 340, clientY: 700 });
skillPull.onpointerup();
assert.equal(skillMenu.hidden, false);

// 3. Radar hold still -> 自動判斷 hot immediately; near-miss stays on 自動判斷; strict inside-pill triggers 技術探索
const radar = byIdMap.get("radarTile");
const rr = radar.getBoundingClientRect();
radar.onpointerdown({ isPrimary: true, button: 0, pointerId: 2, clientX: rr.left + 40, clientY: rr.top + 35 });
assert.equal(skillFan.hidden, false);
assert.equal(fanAuto.classList.contains("hot"), true);
// Near-miss 8px below fanLeft must NOT trigger fanLeft
radar.onpointermove({ pointerId: 2, clientX: 142, clientY: 478 });
assert.equal(fanLeft.classList.contains("hot"), false);
// Strictly inside fanLeft -> triggers 技術探索
radar.onpointermove({ pointerId: 2, clientX: 142, clientY: 450 });
assert.equal(fanLeft.classList.contains("hot"), true);
assert.equal(fanAuto.classList.contains("recede"), true);
radar.onpointerup({ pointerId: 2, clientX: 142, clientY: 450 });
assert.equal(picker.active().prefix, "$technique-research 探索雷達（技術探索）");
assert.equal(picker.compose("點解手機見到氣泡？"), "$technique-research 探索雷達（技術探索）\n點解手機見到氣泡？");
// Does not double-prepend if draft already has $skill
assert.equal(picker.compose("$technique-research\nhello"), "$technique-research\nhello");
// Original textarea draft stays untouched
assert.equal(msg.value, "  保留草稿\n第二行  ");

// 4. Radar hold -> slide right strictly inside fanRight -> 寓言故事
skillPull.onclick({ detail: 1 });
const radar2 = byIdMap.get("radarTile");
const rr2 = radar2.getBoundingClientRect();
radar2.onpointerdown({ isPrimary: true, button: 0, pointerId: 3, clientX: rr2.left + 40, clientY: rr2.top + 35 });
radar2.onpointermove({ pointerId: 3, clientX: 320, clientY: 450 });
assert.equal(fanRight.classList.contains("hot"), true);
radar2.onpointerup({ pointerId: 3, clientX: 320, clientY: 450 });
assert.equal(picker.active().prefix, "$technique-research 探索雷達（寓言故事）");

// 5. Per-chat isolation: chat-b starts clean without chat-a's selection
activeBox = "demo/chat-b";
picker.sync();
assert.equal(picker.active(), null);
assert.deepEqual(skillGrid.children.map(c => c.id || c.dataset.skill), ["radarTile", "addSkillTile"]);

// 6. Hide 探索雷達 via Add Skill placement sheet -> Undo restores
skillPull.onclick({ detail: 1 });
byIdMap.get("addSkillTile").onclick();
assert.equal(skillLib.hidden, false);
skillLibList.querySelectorAll("[data-inspect]").find(r => r.dataset.inspect === "technique-research").onclick();
assert.equal(skillPlace.hidden, false);
skillOptLocal.onclick();
assert.deepEqual(skillGrid.children.map(c => c.id || c.dataset.skill), ["addSkillTile"]);
assert.equal(skillUndo.hidden, false);
skillUndo.onclick();
assert.deepEqual(skillGrid.children.map(c => c.id || c.dataset.skill), ["radarTile", "addSkillTile"]);

// 7. Send clear / restore + recording guard
const saved = { id: "technique-research", label: "探索雷達 · 自動判斷", icon: "radar", prefix: "$technique-research 探索雷達（自動判斷）" };
picker.restore("demo/chat-a", saved);
activeBox = "demo/chat-a";
picker.sync();
assert.equal(picker.active().prefix, "$technique-research 探索雷達（自動判斷）");
picker.clear("demo/chat-a");
assert.equal(picker.active(), null);

env.rec = {};
const r3 = byIdMap.get("radarTile");
r3.onclick({ detail: 0, pointerType: "" });
assert.equal(picker.active(), null);

console.log(`PASS Exploration Radar picker (${hasInboxHtml ? "public/index.html" : "agent-inbox-ui/skills-picker.js"}): metadata, icon-only, fan modes, per-chat isolation, hide + undo, compose/restore`);
