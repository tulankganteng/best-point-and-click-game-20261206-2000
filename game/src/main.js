// main.js: boots The Last Light of Tanjung Senja. It sizes the canvas to the
// window, runs the animation loop, routes clicks and keys to the hotspot,
// dialogue and inventory modules, and honours the ?shot= presets the maker
// uses to photograph the game in each of its states.

import { createGameState, addItem, statusLine } from './state.js';
import { paintScene } from './scene.js';
import { drawKeeper } from './keeper.js';
import {
  listHotspots, hitTestHotspot, drawHotspotGlints, drawHoverLabel,
} from './hotspots.js';
import {
  openDialogue, closeDialogue, isDialogueOpen, drawDialogueBox, dialogueHitTest,
} from './dialogue.js';
import { drawInventoryStrip, inventoryHitTest } from './inventory.js';
import { activateHotspot, readNote, flickLantern } from './puzzle.js';
import { drawTitleOverlay, drawWinOverlay, PLAY_AGAIN_RECT, BEGIN_RECT, inRect } from './overlays.js';
import {
  unlockAudio, setMuted, isMuted, playClick,
} from './audio.js';

const W = 1280;
const H = 800;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const muteBtn = document.getElementById('mute');

const state = createGameState();
let scale = 1;
let offsetX = 0;
let offsetY = 0;

/** Fit the 1280x800 stage into the window, letterboxed. */
function resize() {
  const scaleX = window.innerWidth / W;
  const scaleY = window.innerHeight / H;
  scale = Math.min(scaleX, scaleY);
  canvas.style.width = `${Math.floor(W * scale)}px`;
  canvas.style.height = `${Math.floor(H * scale)}px`;
  offsetX = (window.innerWidth - W * scale) / 2;
  offsetY = (window.innerHeight - H * scale) / 2;
}

window.addEventListener('resize', resize);
resize();

/** Window coordinates to logical canvas coordinates. */
function toLogical(clientX, clientY) {
  return {
    x: (clientX - offsetX) / scale,
    y: (clientY - offsetY) / scale,
  };
}

/** Screenshot presets: real states of the game, reached through its own code.
    ?shot=opening shows the first scene; ?shot=dialogue opens a mid-play line
    with the keeper; ?shot=win shows the lit beacon and the ending. */
function applyShotPreset() {
  const shot = new URLSearchParams(window.location.search).get('shot');
  if (shot === 'opening') {
    state.started = true;
    return;
  }
  if (!shot) return; // No preset: the title screen shows first.
  state.started = true;
  if (shot === 'dialogue') {
    state.talked = true;
    state.hasKey = true;
    addItem(state, 'key');
    state.chestOpen = true;
    addItem(state, 'flask');
    addItem(state, 'matches');
    openDialogue(state, 'Pak Darma', 'Minyak dan korek sudah di tanganmu. Naiklah ke ruang lampu di puncak mercusuar, isi lampunya, lalu nyalakan.');
  } else if (shot === 'win') {
    state.talked = true;
    state.hasKey = true;
    addItem(state, 'key');
    state.chestOpen = true;
    addItem(state, 'flask');
    addItem(state, 'matches');
    state.oilPoured = true;
    state.lit = true;
    state.won = true;
  }
}

applyShotPreset();

/** One frame: paint the scene, the keeper, the hotspots, the strip, then any
    open dialogue and the title or win overlay on top. */
function draw(t) {
  ctx.clearRect(0, 0, W, H);
  paintScene(ctx, state, t);
  drawKeeper(ctx, state, t);
  if (state.started && !state.won) drawHotspotGlints(ctx, state, t);
  drawInventoryStrip(ctx, state);
  drawDialogueBox(ctx, state);
  drawHoverLabel(ctx, state);
  if (!state.started) drawTitleOverlay(ctx, t);
  if (state.won && !isDialogueOpen(state)) drawWinOverlay(ctx, t);
  statusEl.textContent = statusLine(state);
}

function loop(t) {
  draw(t);
  window.requestAnimationFrame(loop);
}
window.requestAnimationFrame(loop);

function updateHover(clientX, clientY) {
  const { x, y } = toLogical(clientX, clientY);
  state.hoverX = x;
  state.hoverY = y;
  if (!state.started || state.won) {
    state.hoveredHotspot = null;
    canvas.style.cursor = 'default';
    return;
  }
  const hotspot = hitTestHotspot(state, x, y);
  state.hoveredHotspot = hotspot ? hotspot.id : null;
  canvas.style.cursor = hotspot ? 'pointer' : 'default';
}

canvas.addEventListener('pointermove', (event) => {
  updateHover(event.clientX, event.clientY);
});

canvas.addEventListener('pointerdown', (event) => {
  unlockAudio();
  const { x, y } = toLogical(event.clientX, event.clientY);
  if (!state.started) {
    if (inRect(x, y, BEGIN_RECT)) {
      state.started = true;
      playClick();
    }
    return;
  }
  if (state.won && !isDialogueOpen(state)) {
    if (inRect(x, y, PLAY_AGAIN_RECT)) {
      const fresh = createGameState();
      Object.assign(state, fresh);
      state.started = true;
      playClick();
    }
    return;
  }
  if (isDialogueOpen(state)) {
    if (dialogueHitTest(x, y)) closeDialogue(state);
    return;
  }
  const item = inventoryHitTest(state, x, y);
  if (item) {
    if (item.id === 'note') {
      readNote(state);
      return;
    }
    if (item.id === 'lantern') {
      flickLantern(state);
      return;
    }
    state.selectedItem = state.selectedItem === item.id ? null : item.id;
    playClick();
    return;
  }
  const hotspot = hitTestHotspot(state, x, y);
  if (hotspot) activateHotspot(state, hotspot.id);
});

window.addEventListener('keydown', (event) => {
  unlockAudio();
  if (event.key === 'Escape') {
    if (isDialogueOpen(state)) closeDialogue(state);
    return;
  }
  if (event.key === 'Tab') {
    event.preventDefault();
    const list = listHotspots(state);
    if (list.length === 0) return;
    state.focusedHotspot = (state.focusedHotspot + (event.shiftKey ? list.length - 1 : 1)) % list.length;
    state.tabFocused = true;
    const focused = list[state.focusedHotspot];
    state.hoveredHotspot = focused.id;
    playClick();
    return;
  }
  if ((event.key === 'Enter' || event.key === ' ') && state.started && !state.won) {
    const list = listHotspots(state);
    const focused = list[state.focusedHotspot];
    if (focused && !isDialogueOpen(state)) activateHotspot(state, focused.id);
  }
});

muteBtn.addEventListener('click', () => {
  unlockAudio();
  setMuted(!isMuted());
  muteBtn.textContent = isMuted() ? '✕' : '♪';
  muteBtn.setAttribute('aria-label', isMuted() ? 'Unmute sound' : 'Mute sound');
});
