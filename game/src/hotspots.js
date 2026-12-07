// Hotspots: the four things in the scene the player can click. Each one has
// a shape for hit-testing, a name and a verb for the hover label, and a glow
// ring drawn over it so it reads as usable. The brass key leaves the scene
// once it has been taken.

import { LAMP } from './scene.js';

/** Static hotspot geometry, in logical canvas coordinates. */
export const HOTSPOT_DEFS = [
  {
    id: 'keeper',
    name: 'Pak Darma, the keeper',
    verb: 'Talk',
    kind: 'rect',
    x: 384, y: 492, w: 96, h: 172,
  },
  {
    id: 'key',
    name: 'Brass Key',
    verb: 'Take',
    kind: 'circle',
    x: 282, y: 516, r: 30,
    visible: (state) => !state.hasKey,
  },
  {
    id: 'chest',
    name: 'Old Chest',
    verb: 'Open',
    kind: 'rect',
    x: 552, y: 588, w: 146, h: 84,
  },
  {
    id: 'lamp',
    name: 'Lamp Room',
    verb: 'Use',
    kind: 'circle',
    x: LAMP.x, y: LAMP.y, r: 52,
  },
];

/** The hotspots currently in the scene, in Tab order. */
export function listHotspots(state) {
  return HOTSPOT_DEFS.filter((h) => !h.visible || h.visible(state));
}

function contains(hotspot, x, y) {
  if (hotspot.kind === 'circle') {
    const dx = x - hotspot.x;
    const dy = y - hotspot.y;
    return dx * dx + dy * dy <= hotspot.r * hotspot.r;
  }
  return x >= hotspot.x && x <= hotspot.x + hotspot.w
    && y >= hotspot.y && y <= hotspot.y + hotspot.h;
}

/** The topmost hotspot under a point, or null. */
export function hitTestHotspot(state, x, y) {
  const list = listHotspots(state);
  for (let i = list.length - 1; i >= 0; i--) {
    if (contains(list[i], x, y)) return list[i];
  }
  return null;
}

function hotspotCenter(hotspot) {
  if (hotspot.kind === 'circle') return { x: hotspot.x, y: hotspot.y };
  return { x: hotspot.x + hotspot.w / 2, y: hotspot.y + hotspot.h / 2 };
}

/** Draw the pulsing golden ring that marks a hotspot as usable, plus the
    brass key itself while it still hangs on its hook. */
export function drawHotspotGlints(ctx, state, t) {
  const list = listHotspots(state);
  for (const hotspot of list) {
    const c = hotspotCenter(hotspot);
    const hovered = state.hoveredHotspot === hotspot.id;
    const focused = state.tabFocused && list[state.focusedHotspot] === hotspot;
    const active = hovered || focused;
    const pulse = 0.5 + 0.3 * Math.sin(t / 450 + c.x);
    ctx.save();
    ctx.strokeStyle = active
      ? `rgba(255, 224, 140, ${0.85 + 0.15 * Math.sin(t / 200)})`
      : `rgba(255, 214, 140, ${pulse})`;
    ctx.lineWidth = active ? 3.5 : 2.5;
    ctx.setLineDash(active ? [] : [8, 7]);
    ctx.beginPath();
    if (hotspot.kind === 'circle') {
      ctx.arc(c.x, c.y, hotspot.r + (active ? 4 : 0), 0, Math.PI * 2);
    } else {
      ctx.ellipse(c.x, c.y, hotspot.w / 2 + (active ? 6 : 2), hotspot.h / 2 + (active ? 6 : 2), 0, 0, Math.PI * 2);
    }
    ctx.stroke();
    ctx.restore();
    if (hotspot.id === 'key') drawBrassKey(ctx, c.x, c.y, t);
  }
}

function drawBrassKey(ctx, x, y, t) {
  const bob = 2 * Math.sin(t / 600);
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.rotate(0.35);
  ctx.strokeStyle = '#d8a93c';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(-8, 0, 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(22, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(16, 0);
  ctx.lineTo(16, 7);
  ctx.moveTo(21, 0);
  ctx.lineTo(21, 7);
  ctx.stroke();
  ctx.restore();
}

/** The floating label shown beside the cursor over a hotspot. */
export function drawHoverLabel(ctx, state) {
  if (!state.hoveredHotspot) return;
  const hotspot = listHotspots(state).find((h) => h.id === state.hoveredHotspot);
  if (!hotspot) return;
  const text = `${hotspot.verb} ${hotspot.name}`;
  ctx.save();
  ctx.font = '600 17px Georgia, serif';
  const w = ctx.measureText(text).width + 24;
  let x = Math.min(state.hoverX + 18, 1280 - w - 8);
  let y = Math.max(state.hoverY - 34, 8);
  ctx.fillStyle = 'rgba(18, 12, 40, 0.88)';
  ctx.strokeStyle = 'rgba(255, 214, 140, 0.7)';
  ctx.lineWidth = 1.5;
  roundRect(ctx, x, y, w, 30, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffe9b0';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + 12, y + 16);
  ctx.restore();
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
