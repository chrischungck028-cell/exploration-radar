// Skills Picker + Exploration Radar Fan UI for Agent Inbox (public/index.html)
// Dependencies from Agent Inbox host script: $, boxKey, rec, micDone, sending, composing
const skillsPicker = (() => {
  const pull = $("skillPull"), menu = $("skillMenu"), msg = $("msg"), grid = $("skillGrid"), fan = $("skillFan");
  const chipBar = $("skillChipBar"), libView = $("skillLib"), libList = $("skillLibList"), placeView = $("skillPlace");
  const placeTitle = $("skillPlaceTitle"), placeInfo = $("skillPlaceInfo"), optPanel = $("skillOptPanel"), optLocal = $("skillOptLocal");
  const toast = $("skillToast"), toastText = $("skillToastText"), undoBtn = $("skillUndo");
  const fanBtns = [...fan.querySelectorAll("button")];
  const [fanLeft, fanAuto, fanRight] = fanBtns;

  const ICONS = {
    radar: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M17 12a5 5 0 1 1-5-5m0 5 7-7"/><circle cx="12" cy="12" r="1"/></svg>',
    add: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>',
    hide: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 6.2A9.8 9.8 0 0 1 12 6c5 0 8.8 3.2 10 6a11.3 11.3 0 0 1-3.1 4.2"/><path d="M6.6 6.6A11.3 11.3 0 0 0 2 12c1.2 2.8 5 6 10 6 1.7 0 3.3-.4 4.7-1.1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
    chev: '<svg class="skChev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'
  };

  // Add your own local skills here if desired; technique-research (探索雷達) is pinned by default.
  const CATALOG = [
    { id: "technique-research", name: "探索雷達", icon: "radar", isRadar: true, shortDesc: "按住預設自動 · 準確滑入左右切換", detail: "只於明確叫用時啟動。輕觸或按住放手即選「自動判斷」；手指明確滑入兩側氣泡框內先會切換模式。", prefix: "$technique-research 探索雷達（自動判斷）" }
  ];
  const byId = id => CATALOG.find(s => s.id === id);
  const DEFAULT_PINNED = ["technique-research"];
  const currentBox = () => (typeof boxKey === "function" ? boxKey() : "_home");

  const pinnedMem = new Map(), selMem = new Map();
  let page = "", inspectingId = null, lastHidden = null, gesture = null, ghostEl = null, toastTimer = 0;
  let pullStart = null, pullDragged = false, lastBox = null;

  function loadPinned(k) {
    if (pinnedMem.has(k)) return pinnedMem.get(k);
    let arr = null;
    try {
      const raw = localStorage.getItem("skillsPinned:" + k);
      if (raw !== null) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) arr = parsed.filter(id => byId(id));
      }
    } catch {}
    const list = arr !== null ? arr : [...DEFAULT_PINNED];
    pinnedMem.set(k, list);
    return list;
  }
  function savePinned(k, list) {
    const clean = [...new Set(list.filter(id => byId(id)))];
    pinnedMem.set(k, clean);
    try { localStorage.setItem("skillsPinned:" + k, JSON.stringify(clean)); } catch {}
  }
  function loadSel(k) {
    if (selMem.has(k)) return selMem.get(k);
    let s = null;
    try {
      const parsed = JSON.parse(localStorage.getItem("skillSel:" + k) || "null");
      if (parsed && parsed.id && parsed.prefix && parsed.label && byId(parsed.id)) s = parsed;
    } catch {}
    selMem.set(k, s);
    return s;
  }
  function saveSel(k, s) {
    selMem.set(k, s || null);
    try { s ? localStorage.setItem("skillSel:" + k, JSON.stringify(s)) : localStorage.removeItem("skillSel:" + k); } catch {}
  }

  function showToast(text, tone = "", showUndo = false, autoHideMs = 0) {
    clearTimeout(toastTimer);
    if (!toast || !toastText) return;
    toastText.textContent = text || "";
    toast.hidden = !text;
    toast.classList.toggle("live", tone === "live");
    toast.classList.toggle("warn", tone === "warn");
    if (undoBtn) undoBtn.hidden = !showUndo || !lastHidden || lastHidden.box !== currentBox();
    if (text && autoHideMs > 0) toastTimer = setTimeout(() => { if (toastText.textContent === text) showToast(""); }, autoHideMs);
  }

  function clearGhost() { if (ghostEl) { ghostEl.remove(); ghostEl = null; } }
  function createGhost(skill, x, y) {
    clearGhost();
    const el = document.createElement("div");
    el.className = "skillGhost";
    el.innerHTML = `${ICONS[skill.icon]}<span>${skill.name}</span>`;
    el.style.left = x + "px"; el.style.top = y + "px";
    document.body.appendChild(el);
    ghostEl = el;
  }

  function resetFanVisuals() {
    fan.hidden = true;
    const radar = $("radarTile");
    if (radar) { radar.classList.remove("holding"); radar.setAttribute("aria-expanded", "false"); }
    for (const b of fanBtns) b.classList.remove("hot", "recede");
  }

  function positionFan() {
    const radar = $("radarTile");
    if (!radar || !radar.getBoundingClientRect) return;
    const menuRect = menu.getBoundingClientRect(), radarRect = radar.getBoundingClientRect();
    const host = $("v-detail");
    const hr = host?.getBoundingClientRect ? host.getBoundingClientRect() : { left: 0, right: document.documentElement?.clientWidth || 390 };
    const availW = Math.max(200, (hr.right - hr.left) - 24);
    const fanW = Math.min(286, availW);
    fan.style.width = fanW + "px";
    const center = radarRect.left + radarRect.width / 2;
    const left = Math.max(hr.left + 12, Math.min(hr.right - 12 - fanW, center - fanW / 2));
    fan.style.left = (left - menuRect.left) + "px";
    fan.style.right = "auto";
  }

  function enterDragMode(g, x, y) {
    if (g.dragging) return;
    g.dragging = true; g.mode = "drag";
    resetFanVisuals();
    g.tile.classList.add("dragging-src");
    createGhost(g.skill, x, y);
    const add = $("addSkillTile");
    if (add) {
      add.classList.remove("addTile");
      add.classList.add("hideMorph");
      add.innerHTML = `${ICONS.hide}<span>隱藏</span>`;
    }
    showToast(`拖入右下「隱藏」格放手，從此對話收回`, "warn");
  }

  function exitDragMode() {
    clearGhost();
    for (const b of grid.querySelectorAll(".dragging-src")) b.classList.remove("dragging-src");
    const add = $("addSkillTile");
    if (add && add.classList.contains("hideMorph")) {
      add.classList.remove("hideMorph", "armed");
      add.classList.add("addTile");
      add.innerHTML = `${ICONS.add}<span>Add Skill</span>`;
    }
  }

  function checkOverHide(e) {
    const target = $("addSkillTile");
    if (!target) return false;
    const r = target.getBoundingClientRect();
    const hit = e.clientX >= r.left + 4 && e.clientX <= r.right + 12 && e.clientY >= r.top - 4 && e.clientY <= r.bottom + 10;
    target.classList.toggle("armed", hit);
    const label = target.querySelector("span");
    if (label) label.textContent = hit ? "放手隱藏" : "隱藏";
    if (ghostEl) ghostEl.classList.toggle("overHide", hit);
    showToast(hit ? `放手隱藏「${gesture.skill.name}」（仍留喺電腦）` : `移入「隱藏」格放手收回 · 其他位置放手取消`, "warn");
    return hit;
  }

  function hideSkill(skill) {
    const k = currentBox();
    savePinned(k, loadPinned(k).filter(id => id !== skill.id));
    lastHidden = { box: k, skillId: skill.id };
    if (loadSel(k)?.id === skill.id) saveSel(k, null);
    renderGrid(); sync(); showPage("grid");
    showToast(`已從此對話隱藏「${skill.name}」（仍留喺電腦）`, "warn", true, 5000);
  }

  function selectSkill(selObj) {
    close();
    if (rec || micDone || sending || composing || msg.disabled || msg.readOnly) return;
    const k = currentBox(), curSel = loadSel(k);
    const next = curSel && curSel.prefix === selObj.prefix ? null : selObj;
    saveSel(k, next);
    sync();
    msg.focus();
  }

  function aimRadarFan(e, radar) {
    const dx = e.clientX - gesture.x, dy = e.clientY - gesture.y, dist = Math.hypot(dx, dy);
    if (dist > 18) gesture.moved = true;
    if (dy < -16) gesture.wentUp = true;

    const add = $("addSkillTile"), addRect = add?.getBoundingClientRect ? add.getBoundingClientRect() : null;
    if (!gesture.wentUp && dx >= 48 && Math.abs(dy) <= 22 && addRect && e.clientX >= addRect.left + 4) {
      enterDragMode(gesture, e.clientX, e.clientY);
      checkOverHide(e);
      return null;
    }

    let hit = null;
    if (dist >= 24) {
      for (const b of [fanLeft, fanRight]) {
        const r = b.getBoundingClientRect();
        const insetL = b === fanRight ? 2 : 0, insetR = b === fanLeft ? 2 : 0;
        if (e.clientX >= r.left + insetL && e.clientX <= r.right - insetR && e.clientY >= r.top && e.clientY <= r.bottom) hit = b;
      }
    }
    if (!hit) {
      const rr = radar.getBoundingClientRect(), ar = fanAuto.getBoundingClientRect();
      const onRadar = e.clientX >= rr.left - 4 && e.clientX <= rr.right + 4 && e.clientY >= rr.top - 4 && e.clientY <= rr.bottom + 4;
      const onAuto = e.clientX >= ar.left - 4 && e.clientX <= ar.right + 4 && e.clientY >= ar.top - 4 && e.clientY <= ar.bottom + 4;
      if (!gesture.moved || onRadar || onAuto) hit = fanAuto;
    }

    const isAuto = hit === fanAuto;
    radar.classList.toggle("holding", isAuto);
    fanAuto.classList.toggle("hot", isAuto);
    fanAuto.classList.toggle("recede", !isAuto);
    fanLeft.classList.toggle("hot", hit === fanLeft);
    fanRight.classList.toggle("hot", hit === fanRight);
    fanLeft.classList.toggle("recede", !isAuto && hit !== fanLeft);
    fanRight.classList.toggle("recede", !isAuto && hit !== fanRight);
    showToast(isAuto ? "放手即選：自動判斷（滑入左右框可切換）" : hit ? `放手選擇 · ${hit.dataset.mode}` : "放手取消", hit ? "live" : "");
    return hit;
  }

  function bindTile(btn, skill) {
    btn.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return;
      btn.setPointerCapture(e.pointerId);
      gesture = { id: e.pointerId, tile: btn, skill, x: e.clientX, y: e.clientY, moved: false, wentUp: false, dragging: false, mode: skill.isRadar ? "radar" : "regular" };
      if (skill.isRadar) {
        fan.hidden = false;
        btn.setAttribute("aria-expanded", "true");
        positionFan();
        aimRadarFan(e, btn);
      }
    };
    btn.onpointermove = e => {
      if (gesture?.id !== e.pointerId) return;
      if (gesture.mode === "drag") {
        if (ghostEl) { ghostEl.style.left = e.clientX + "px"; ghostEl.style.top = e.clientY + "px"; }
        checkOverHide(e);
        return;
      }
      if (gesture.mode === "radar") return void aimRadarFan(e, btn);
      if (Math.hypot(e.clientX - gesture.x, e.clientY - gesture.y) > 26) {
        enterDragMode(gesture, e.clientX, e.clientY);
        checkOverHide(e);
      }
    };
    btn.onpointerup = e => {
      if (gesture?.id !== e.pointerId) return;
      const g = gesture;
      if (g.mode === "drag") {
        const drop = checkOverHide(e);
        gesture = null; exitDragMode();
        if (drop) hideSkill(g.skill); else showToast("");
        return;
      }
      if (g.mode === "radar") {
        const hit = aimRadarFan(e, btn);
        gesture = null; resetFanVisuals(); showToast("");
        if (!hit) return;
        const m = hit.dataset.mode;
        selectSkill({ id: skill.id, label: `探索雷達 · ${m}`, icon: skill.icon, prefix: `$technique-research 探索雷達（${m}）` });
        return;
      }
      gesture = null;
      selectSkill({ id: skill.id, label: skill.name, icon: skill.icon, prefix: skill.prefix });
    };
    btn.onpointercancel = btn.onlostpointercapture = e => {
      if (gesture?.id !== e.pointerId) return;
      const wasDrag = gesture.mode === "drag";
      gesture = null;
      if (wasDrag) exitDragMode();
      resetFanVisuals(); showToast("");
    };
    btn.oncontextmenu = e => e.preventDefault();
    btn.onclick = e => {
      if (!e.detail && !e.pointerType) {
        if (skill.isRadar) selectSkill({ id: skill.id, label: "探索雷達 · 自動判斷", icon: skill.icon, prefix: skill.prefix });
        else selectSkill({ id: skill.id, label: skill.name, icon: skill.icon, prefix: skill.prefix });
      }
    };
    if (skill.isRadar) {
      btn.onkeydown = e => {
        if (e.key === "ArrowUp") {
          e.preventDefault(); e.stopPropagation();
          fan.hidden = false; btn.setAttribute("aria-expanded", "true"); positionFan();
          fanAuto.classList.add("hot"); fanAuto.focus();
        }
      };
    }
  }

  function renderGrid() {
    const k = currentBox(), pinned = loadPinned(k).map(byId).filter(Boolean), sel = loadSel(k);
    const count = pinned.length + 1;
    grid.classList.toggle("compact4", count >= 4);
    grid.style.setProperty("--cols", String(Math.min(4, Math.max(1, count))));
    const frag = document.createDocumentFragment();
    for (const s of pinned) {
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "pinTile"; btn.dataset.skill = s.id;
      if (s.isRadar) {
        btn.id = "radarTile"; btn.setAttribute("aria-controls", "skillFan"); btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "探索雷達，輕觸或按住放手預設自動判斷，滑入左右框切換模式");
      } else {
        btn.setAttribute("aria-label", `${s.name}，輕觸選用，刻意向右拖可隱藏`);
      }
      btn.setAttribute("aria-pressed", String(sel?.id === s.id));
      btn.innerHTML = `${ICONS[s.icon]}<span>${s.name}</span>`;
      bindTile(btn, s);
      frag.appendChild(btn);
    }
    const add = document.createElement("button");
    add.type = "button"; add.id = "addSkillTile"; add.className = "addTile";
    add.innerHTML = `${ICONS.add}<span>Add Skill</span>`;
    add.onclick = () => showPage("library");
    frag.appendChild(add);
    grid.replaceChildren(frag);
  }

  function renderLib() {
    const k = currentBox(), pinnedSet = new Set(loadPinned(k));
    const localItems = CATALOG.filter(s => !pinnedSet.has(s.id));
    const pinnedItems = CATALOG.filter(s => pinnedSet.has(s.id));
    const section = (title, items) => !items.length ? "" : `<div class="skSec">${title}</div>` + items.map(s => {
      const p = pinnedSet.has(s.id);
      return `<button type="button" class="skRow" data-inspect="${s.id}"><span class="skIcon${p ? "" : " mute"}">${ICONS[s.icon]}</span><span class="skText"><b>${s.name}</b><small>${s.shortDesc}</small></span><span class="skPill${p ? " pinned" : ""}">${p ? "面板" : "電腦"}</span>${ICONS.chev}</button>`;
    }).join("");
    libList.innerHTML = section("未放喺此對話（留喺電腦）", localItems) + section("已顯示喺此對話面板", pinnedItems);
    for (const row of libList.querySelectorAll("[data-inspect]")) {
      row.onclick = () => { inspectingId = row.dataset.inspect; renderPlace(); showPage("place"); };
    }
  }

  function renderPlace() {
    const s = byId(inspectingId);
    if (!s) return;
    const pinned = loadPinned(currentBox()).includes(s.id);
    placeTitle.textContent = s.name;
    placeInfo.innerHTML = `<code>${s.prefix}</code><p>${s.detail}</p>`;
    optPanel.setAttribute("aria-checked", String(pinned));
    optLocal.setAttribute("aria-checked", String(!pinned));
  }

  function setPlacement(pin) {
    const k = currentBox(), s = byId(inspectingId);
    if (!s) return;
    if (pin) {
      const curList = loadPinned(k);
      if (!curList.includes(s.id)) savePinned(k, [...curList, s.id]);
      renderGrid(); sync(); showPage("grid");
      showToast(`已於此對話加入「${s.name}」`, "live", false, 2400);
    } else hideSkill(s);
  }

  function showPage(next) {
    page = next;
    if (gesture) { if (gesture.mode === "drag") exitDragMode(); gesture = null; }
    resetFanVisuals();
    menu.hidden = !page;
    pull.setAttribute("aria-expanded", String(!!page));
    grid.hidden = page !== "grid";
    libView.hidden = page !== "library";
    placeView.hidden = page !== "place";
    if (page === "grid") renderGrid();
    if (page === "library") renderLib();
    if (page === "place") renderPlace();
  }

  function close() {
    showPage("");
    if (toast && !toast.hidden && undoBtn?.hidden) showToast("");
  }

  function sync() {
    const k = currentBox(), sel = loadSel(k);
    if (k !== lastBox) {
      lastBox = k;
      if (lastHidden && lastHidden.box !== k) showToast("");
      if (page === "grid") renderGrid();
    }
    pull.classList.toggle("chosen", !!sel);
    if (chipBar) {
      if (sel) {
        chipBar.hidden = false;
        chipBar.innerHTML = `<button type="button" class="skChip" id="activeSkillChip" aria-label="取消已選技能：${sel.label}">${ICONS[sel.icon]}<span>${sel.label}</span><span class="skx">${ICONS.x}</span></button>`;
        const chip = $("activeSkillChip");
        if (chip) chip.onclick = () => { saveSel(k, null); sync(); if (page === "grid") renderGrid(); };
      } else {
        chipBar.hidden = true;
        chipBar.innerHTML = "";
      }
    }
    return sel?.prefix || "";
  }

  function active(k = currentBox()) { return loadSel(k); }
  function clear(k = currentBox()) { saveSel(k, null); if (k === currentBox()) sync(); }
  function restore(k, sel) { if (!sel) return; saveSel(k, sel); if (k === currentBox()) sync(); }
  function compose(bodyText, k = currentBox()) {
    const sel = loadSel(k);
    if (!sel || !bodyText) return bodyText;
    if (bodyText.startsWith(sel.prefix) || /^\$[a-z0-9-]+/i.test(bodyText)) return bodyText;
    return sel.prefix + "\n" + bodyText;
  }
  function seed(targetBox, fromBox) {
    if (!targetBox || !fromBox || targetBox === fromBox) return;
    try { if (localStorage.getItem("skillsPinned:" + targetBox) !== null) return; } catch {}
    const from = loadPinned(fromBox);
    if (from.join(",") !== DEFAULT_PINNED.join(",")) savePinned(targetBox, from);
  }

  for (let i = 0; i < fanBtns.length; i++) {
    const b = fanBtns[i];
    b.onclick = () => {
      const m = b.dataset.mode;
      selectSkill({ id: "technique-research", label: `探索雷達 · ${m}`, icon: "radar", prefix: `$technique-research 探索雷達（${m}）` });
    };
    b.onkeydown = e => {
      if (e.key === "ArrowLeft") { e.preventDefault(); fanBtns[(i + 2) % 3].focus(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); fanBtns[(i + 1) % 3].focus(); }
      else if (e.key === "ArrowDown" || e.key === "Escape") { e.preventDefault(); resetFanVisuals(); $("radarTile")?.focus(); }
    };
  }

  pull.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0) return;
    pullStart = { id: e.pointerId, x: e.clientX, y: e.clientY };
    pullDragged = false;
    pull.setPointerCapture(e.pointerId);
  };
  pull.onpointermove = e => {
    if (pullStart?.id !== e.pointerId || pullDragged) return;
    if (Math.max(pullStart.x - e.clientX, pullStart.y - e.clientY) >= 14) { pullDragged = true; showPage("grid"); }
  };
  pull.onpointerup = pull.onpointercancel = pull.onlostpointercapture = () => { pullStart = null; };
  pull.onclick = e => {
    if (pullDragged && e.detail) { pullDragged = false; return; }
    pullDragged = false;
    showPage(page ? "" : "grid");
  };

  if ($("skillLibBack")) $("skillLibBack").onclick = () => showPage("grid");
  if ($("skillPlaceBack")) $("skillPlaceBack").onclick = () => showPage("library");
  if (optPanel) optPanel.onclick = () => setPlacement(true);
  if (optLocal) optLocal.onclick = () => setPlacement(false);
  if (undoBtn) undoBtn.onclick = () => {
    if (!lastHidden || lastHidden.box !== currentBox()) return;
    const k = lastHidden.box, s = byId(lastHidden.skillId);
    lastHidden = null;
    if (!s) return;
    const curList = loadPinned(k);
    if (!curList.includes(s.id)) savePinned(k, [...curList, s.id]);
    renderGrid(); sync(); showPage("grid");
    showToast(`已復原「${s.name}」到此對話面板`, "live", false, 2400);
  };

  document.addEventListener("pointerdown", e => {
    if (page && !menu.contains(e.target) && !pull.contains(e.target) && !(toast && toast.contains(e.target))) close();
  }, true);
  document.addEventListener("keydown", e => {
    if (!page || e.key !== "Escape") return;
    e.preventDefault();
    if (!fan.hidden) { resetFanVisuals(); $("radarTile")?.focus(); }
    else if (page === "place") showPage("library");
    else if (page === "library") showPage("grid");
    else { close(); pull.focus(); }
  });
  window.addEventListener("resize", () => { if (!fan.hidden) positionFan(); });

  renderGrid();
  sync();
  return { sync, close, active, clear, restore, compose, seed };
})();
