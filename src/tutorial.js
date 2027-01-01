/* Guided tutorial: spotlight steps in three phases (menus, tools, build a tiny house).
   Runs on a temporary build; the user's own project is kept aside and restored afterwards. */

const SEEN_KEY = 'ecoplanner.tourSeen';
const PHASES = ['Menus', 'Tools', 'Try it'];

export function initTutorial(api) {
  const $ = s => document.querySelector(s);
  const { bus, store } = api;
  const el = {
    ring: $('#tourRing'), card: $('#tourCard'), title: $('#tourTitle'), text: $('#tourText'), prog: $('#tourProg'),
    phase: $('#tourPhase'), bar: $('#tourBar'), back: $('#tourBack'), next: $('#tourNext'), skip: $('#tourSkip'), exit: $('#tourExit'),
    dim: $('#tourDim'), cuts: $('#tourCuts'), offer: $('#tourOffer'), live: $('#tourLive'), goal: $('#tourGoal')
  };

  let idx = -1, saved = null, savedPanels = null, startRot = 0, off = [];
  const count = () => { const g = api.getState().grid; let n = 0; const mats = new Set(); for (let i = 0; i < g.length; i++) if (g[i]) { n++; if (!(g[i] & 0x8000)) mats.add(g[i] & 255); } return { n, mats: mats.size }; };

  const openMenu = () => { if ($('#mainMenu').hidden) $('#bMenu').click(); };
  const closeMenu = () => { if (!$('#mainMenu').hidden) $('#bMenu').click(); };

  /* each step: phase (0-2), title, text, target selector, optional prep(), wait = { event, test } (else a Next button) */
  const STEPS = [
    { ph: 0, title: 'Welcome to Eco Planner', text: 'Plan a block build and get the material list for it. This short tour has three parts: the menus, the tools, and a tiny house to build. It uses a practice build, so your own project is safe. You can leave at any time.', target: null },
    { ph: 0, title: 'The top bar', text: 'Name your project and choose the build area size here. The Lists button shows or hides the shopping list, and the Menu button holds everything else.', target: 'header' },
    { ph: 0, title: 'The Menu', text: 'Click Menu (the burger button) to open it. It lists New, Save, Save as, Open, Insert build, Share code, Import terrain and Help. The next steps show the main ones.', target: '#mainMenu', prep: openMenu },
    { ph: 0, title: 'Save and open', text: 'Save keeps your project in the saves folder (Ctrl+S). Save as exports it as a file, and Open loads a saved file. Share code gives you a short code to send to someone else.', target: '#mainMenu', prep: openMenu },
    { ph: 0, title: 'Insert build', text: 'Insert build adds the blocks of another saved file into this project. Pick the file, then click in the 3D area to place it. Terrain in that file is left out.', target: '#bAddBuild', prep: openMenu },
    { ph: 0, title: 'Import terrain', text: 'Import terrain copies the ground (grass, sand, snow and water) from an Eco server map into your plan. In the Layer panel you can hide the terrain or remove it again.', target: '#bTerrain', prep: openMenu },
    { ph: 0, title: 'Help', text: 'Help lists every control and key, and lets you run this tour again.', target: '#bHelp', prep: openMenu },
    { ph: 0, title: 'Build area size', text: 'Pick a preset size, or choose Custom and type your own width, height and depth. Resize applies it.', target: '#preset' },
    { ph: 0, title: 'Tools', text: 'Place and erase blocks, pick a block to copy it, and select areas. The number in front of each tool is its key (while the 3D area has focus).', target: '#tools' },
    { ph: 0, title: 'Layers', text: 'Layers are the height levels of your build. Move the layer up and down here, or with the Page Up and Page Down keys, and hide layers above or below to see inside. Tick Underground layers to build below ground level, and use Hide terrain or Remove terrain for imported ground. You can build on any layer you like.', target: '#layer' },
    { ph: 0, title: 'Shapes and blocks', text: 'Choose a shape (cube, stairs, roof...) and a material. Rotate turns the shape, or press R.', target: '#shapes' },
    { ph: 0, title: 'Shopping list', text: 'As you build, the right panel totals the blocks, raw resources and items to craft. This is what you take into the game.', target: '#right' },
    { ph: 0, title: 'The 3D area', text: 'Right-drag to orbit, middle-drag to pan, scroll to zoom, W A S D to move and F to focus. Click the area to give it keyboard focus.', target: '#cv', next: 'Start the tools part' },

    { ph: 1, title: 'Choose a block', text: 'Click any material in the block list on the left.', target: '#pal', prep: () => { api.setTool('place'); }, wait: { event: 'mat' }, hint: 'Pick a material' },
    { ph: 1, title: 'Place blocks', text: 'Click on the floor grid in the 3D area to place a block, and drag to paint several. Hold Shift and click to draw a straight line: the block under the cursor lights up as the start, move the cursor to the end and click. Hold Shift and Alt together to lock the line to one axis. Place at least three blocks.', target: '#cv', prep: () => { api.setTool('place'); api.setShape(0, 0); }, wait: { event: 'edit', test: (d, c) => c.n >= 3 }, hint: 'Place 3 blocks' },
    { ph: 1, title: 'Pick a shape', text: 'Choose Stairs in the shape list. You can still orbit the 3D view with right-drag, or place blocks, if you like.', target: '#shapes', free: ['#cv'], prep: () => api.setShape(0, 0), wait: { event: 'shape', test: () => api.getState().curShape !== 0 }, hint: 'Choose Stairs' },
    { ph: 1, title: 'Rotate it', text: 'Press the Rotate button, or press R while the 3D area has focus. The preview shows which way the stairs face. The 3D view stays free: right-drag to look around, or place a block.', target: '#bRot', free: ['#cv'], prep: () => { startRot = api.getState().curRot; }, wait: { event: 'shape', test: () => api.getState().curRot !== startRot }, hint: 'Rotate the shape' },
    { ph: 1, title: 'Erase tool', text: 'Choose Erase (or press 3).', target: '[data-tool=erase]', wait: { event: 'tool', test: d => d === 'erase' }, hint: 'Choose Erase' },
    { ph: 1, title: 'Erase a block', text: 'Click a block to remove it. If you cannot see one, go back down a layer first.', target: '#cv', wait: { event: 'edit', test: d => d.removed > 0 }, hint: 'Erase a block' },
    { ph: 1, title: 'Pick tool', text: 'Choose Pick (or press 4). It copies a block you click, with its material, shape and rotation.', target: '[data-tool=pick]', wait: { event: 'tool', test: d => d === 'pick' }, hint: 'Choose Pick' },
    { ph: 1, title: 'Pick a block', text: 'Click a block you placed. Its material and shape become your current ones.', target: '#cv', wait: { event: 'mat' }, hint: 'Click a block' },
    { ph: 1, title: 'Paint layer tool', text: 'Choose Paint layer (or press 6). It places many blocks while you drag, and only on the current layer.', target: '[data-tool=paint]', wait: { event: 'tool', test: d => d === 'paint' }, hint: 'Choose Paint layer' },
    { ph: 1, title: 'Paint a row', text: 'Hold the left button and drag across the floor grid. Blocks appear only on the current layer, even behind other blocks. Change the layer with the slider or [ and ].', target: '#cv', free: ['#left'], wait: { event: 'edit', test: d => d.added >= 4 }, hint: 'Drag to paint' },
    { ph: 1, title: 'Select with a box', text: 'Choose Select with box (or press 7). Then click one corner, the opposite corner, and set the height with a third click.', target: '[data-tool=select]', wait: { event: 'tool', test: d => d === 'select' }, hint: 'Choose Select with box' },
    { ph: 1, title: 'Draw the selection', text: 'Three clicks: a corner, the opposite corner, then the height. Esc cancels. Once selected you can copy, cut, flip and rotate it.', target: '#cv', wait: { event: 'sel', test: () => !!api.getState().sel }, hint: 'Select an area' },
    { ph: 1, title: 'Figures', text: 'Open the Figures menu for spheres, domes, cylinders and more.', target: '#bFig', prep: () => { api.setSel(null); api.setTool('place'); api.toggleFigPanel(false); }, wait: { event: 'figpanel', test: d => d === true }, hint: 'Open Figures' },
    { ph: 1, title: 'Draw a figure', text: 'Choose a figure, then click three times in the 3D area: one corner, the opposite corner, then the height. Pick a different figure first if you like.', target: '#figPanel', free: ['#cv'], wait: { event: 'edit', test: d => d.added >= 6 }, hint: 'Draw a figure' },

    { ph: 1, title: 'Stack figures', text: 'Figures can be joined, such as a roof on walls. Tick Stack on top of a build in the Figures menu.', target: '#figPanel', prep: () => { api.toggleItemPanel(false); api.toggleFigPanel(true); api.setFigStack(false); }, wait: { event: 'figstack', test: d => d === true }, hint: 'Tick the box' },
    { ph: 1, title: 'Put a roof on it', text: 'Choose Pyramid, then point at the top of your figure or a block. The preview takes its width and depth. Click to place it, or Shift+click to set the height yourself.', target: '#figPanel', free: ['#cv'], prep: () => { api.toggleFigPanel(true); api.setFigStack(true); }, wait: { event: 'edit', test: d => d.added >= 1 }, hint: 'Stack a figure' },
    { ph: 1, title: 'Items', text: 'Open the Items menu for doors and other things that are not blocks.', target: '#bItems', prep: () => { api.setFigStack(false); api.toggleFigPanel(false); api.toggleItemPanel(false); api.setTool('place'); }, wait: { event: 'itempanel', test: d => d === true }, hint: 'Open Items' },
    { ph: 1, title: 'Place a door', text: 'Choose a door, then click in the 3D area where it goes. A door is 1 wide and 2 high and turns to run along the walls beside it. R turns it, Esc stops placing.', target: '#itemPanel', free: ['#cv'], wait: { event: 'edit', test: () => api.getState().grid.some(v => v & 0x8000) }, hint: 'Place a door' },

    { ph: 2, title: 'Build a tiny house', text: 'Now try it yourself. Build a small hut with a floor, four walls and a roof. Use at least two materials and about 30 blocks. Use any tools from the left. The progress line below fills in as you go.', target: null, prep: () => { api.toggleFigPanel(false); api.toggleItemPanel(false); api.setSel(null); api.setTool('place'); }, goal: true, free: ['#cv', '#left'], pos: 'top', wait: { event: 'edit', test: (d, c) => c.n >= 30 && c.mats >= 2 }, hint: 'Build the house' },
    { ph: 2, title: 'Read your shopping list', text: 'The right panel now totals everything your house needs: blocks, raw resources and the items to craft.', target: '#right', ensureRight: true },
    { ph: 2, title: 'Copy the list', text: 'Press Copy as text under Shopping list to copy it, ready to paste anywhere.', target: '#bCopyShop', wait: { event: 'copied' }, hint: 'Copy the list' },
    { ph: 2, title: 'You are ready', text: 'That is everything. Finish to go back to your own project. You can run this tour again from the Menu, under Help.', target: null, next: 'Back to my project' }
  ];

  /* ---------- start / finish ---------- */
  function start() {
    if (idx >= 0) return;
    store.set(SEEN_KEY, '1'); hideOffer();
    window.__ecoTour = true;
    saved = api.serialize();
    const app = $('#app'); savedPanels = [!app.classList.contains('hideL'), !app.classList.contains('hideR')];
    if (!savedPanels[0]) $('#tgL').click(); if (!savedPanels[1]) $('#tgR').click();
    api.deserialize({ format: 'eco-planner', v: 2, name: 'Tutorial build', size: [32, 32, 32], palette: [], rle: [0, 32 * 32 * 32] });
    api.setFigStack(false); api.toggleFigPanel(false); api.toggleItemPanel(false);
    el.card.hidden = false;
    addEventListener('resize', place); addEventListener('keydown', onKey, true);
    REPLACE.forEach(n => bus.addEventListener(n, replace));
    go(0);
  }
  function finish() {
    if (idx < 0) return;
    off.forEach(f => f()); off = [];
    idx = -1; el.card.hidden = true; el.ring.hidden = true; el.dim.setAttribute('hidden', '');
    removeEventListener('resize', place); removeEventListener('keydown', onKey, true);
    REPLACE.forEach(n => bus.removeEventListener(n, replace));
    api.setFigStack(false); api.toggleFigPanel(false); api.toggleItemPanel(false); api.setSel(null); api.setTool('place');
    if (saved) api.deserialize(saved); saved = null;
    window.__ecoTour = false;
    const app = $('#app'); const now = [!app.classList.contains('hideL'), !app.classList.contains('hideR')];
    if (savedPanels) { if (now[0] !== savedPanels[0]) $('#tgL').click(); if (now[1] !== savedPanels[1]) $('#tgR').click(); }
    closeMenu(); ($('#bMenu') || document.body).focus();
  }
  const onKey = e => {
    if (e.key === 'Escape' && el.card.contains(document.activeElement)) { e.preventDefault(); e.stopPropagation(); finish(); }
  };

  /* ---------- steps ---------- */
  function go(i) {
    off.forEach(f => f()); off = [];
    idx = Math.max(0, Math.min(STEPS.length - 1, i));
    const s = STEPS[idx];
    if (!s.prep || s.prep !== openMenu) closeMenu();   // the menu stays open only on the steps that show it
    if (s.ensureRight && $('#app').classList.contains('hideR')) $('#tgR').click();
    if (s.prep) s.prep();
    el.title.textContent = s.title; el.text.textContent = s.text;
    el.phase.textContent = `Part ${s.ph + 1} of ${PHASES.length}: ${PHASES[s.ph]}`;
    el.prog.textContent = `Step ${idx + 1} of ${STEPS.length}`;
    el.bar.style.width = ((idx + 1) / STEPS.length * 100) + '%';
    el.back.disabled = idx === 0;
    const last_ = idx === STEPS.length - 1;
    el.next.textContent = s.next || (last_ ? 'Finish' : 'Next');
    el.next.hidden = !!s.wait;
    el.skip.hidden = !s.wait;
    el.goal.hidden = !s.goal; updateGoal();
    if (s.wait) {
      const h = e => { const c = count(); if (!s.wait.test || s.wait.test(e.detail, c)) done(); else updateGoal(); };
      bus.addEventListener(s.wait.event, h); off.push(() => bus.removeEventListener(s.wait.event, h));
    }
    if (s.goal) { const g = () => updateGoal(); bus.addEventListener('edit', g); off.push(() => bus.removeEventListener('edit', g)); }
    place();
    el.title.focus();
  }
  function done() {
    off.forEach(f => f()); off = [];
    el.live.textContent = 'Done. ' + (idx + 1 < STEPS.length ? 'Next step.' : '');
    el.next.hidden = false; el.skip.hidden = true;
    el.next.textContent = idx === STEPS.length - 1 ? 'Finish' : 'Next';
    el.text.textContent = 'Nice, that worked. ' + (idx + 1 < STEPS.length ? 'Press Next to continue.' : '');
    el.next.focus();
  }
  function updateGoal() {
    if (el.goal.hidden) return;
    const c = count();
    el.goal.textContent = `Blocks ${Math.min(c.n, 30)}/30 · Materials ${Math.min(c.mats, 2)}/2`;
  }

  /* ---------- spotlight + card placement ---------- */
  const REPLACE = ['tool', 'figpanel', 'figstack', 'itempanel', 'layer', 'shape', 'sel'];
  const replace = () => requestAnimationFrame(place);   // the app may resize things after an action (hints, panels)
  function place() {
    if (idx < 0) return;
    const s = STEPS[idx];
    const card = el.card, cuts = [];
    const rectOf = (node, pad) => {
      const b = node.getBoundingClientRect();   // long lists are clipped to what is on screen
      const top = Math.max(b.top, 0), bottom = Math.min(b.bottom, innerHeight);
      return { left: b.left, right: b.right, top, bottom, width: b.width, height: Math.max(0, bottom - top), pad: pad || 0 };
    };
    const t = s.target && $(s.target);
    const visible = n => n && (n.offsetParent !== null || getComputedStyle(n).position === 'fixed');
    let r = null;
    if (visible(t)) {
      if (!t.closest('#view')) t.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      r = rectOf(t, 6); cuts.push(r);
      Object.assign(el.ring.style, { left: r.left - 6 + 'px', top: r.top - 6 + 'px', width: r.width + 12 + 'px', height: r.height + 12 + 'px' });
    }
    el.ring.hidden = !r;
    (s.free || []).forEach(sel => { const n = $(sel); if (visible(n)) cuts.push(rectOf(n, 0)); });   // areas the user may keep using
    el.dim.removeAttribute('hidden');
    el.cuts.innerHTML = cuts.map(c => `<rect x="${c.left - c.pad}" y="${c.top - c.pad}" width="${c.width + c.pad * 2}" height="${c.height + c.pad * 2}" rx="10"/>`).join('');
    const cw = card.offsetWidth, ch = card.offsetHeight, g = 14;
    const clampX = x => Math.max(8, Math.min(x, innerWidth - cw - 8)), clampY = y => Math.max(8, Math.min(y, innerHeight - ch - 8));
    if (s.pos === 'top') {   // top-centre of the 3D area, out of the way of the build
      const v = $('#view').getBoundingClientRect();
      card.style.left = clampX(v.left + (v.width - cw) / 2) + 'px'; card.style.top = '8px'; return;
    }
    if (!r) { card.style.left = clampX((innerWidth - cw) / 2) + 'px'; card.style.top = clampY((innerHeight - ch) / 2) + 'px'; return; }
    const spots = [[r.right + g, r.top], [r.left - cw - g, r.top], [r.left, r.bottom + g], [r.left, r.top - ch - g]];
    let pos = spots.find(([x, y]) => x >= 8 && y >= 8 && x + cw <= innerWidth - 8 && y + ch <= innerHeight - 8);
    if (!pos) pos = [innerWidth - cw - 16, innerHeight - ch - 16];   // large targets: park in a corner
    card.style.left = clampX(pos[0]) + 'px'; card.style.top = clampY(pos[1]) + 'px';
  }

  /* ---------- offer card ---------- */
  function hideOffer() { el.offer.hidden = true; }
  $('#tourOfferStart').onclick = start;
  $('#tourOfferNo').onclick = () => { store.set(SEEN_KEY, '1'); hideOffer(); };
  el.next.onclick = () => { if (idx === STEPS.length - 1) finish(); else go(idx + 1); };
  el.back.onclick = () => go(idx - 1);
  el.skip.onclick = () => go(idx + 1);
  el.exit.onclick = finish;
  $('#bTour').onclick = () => { $('#helpClose').click(); start(); };
  if (!store.get(SEEN_KEY)) el.offer.hidden = false;
}
