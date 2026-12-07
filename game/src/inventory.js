// The inventory strip: a wooden bar along the bottom of the screen holding
// the player's objects. Click an object to pick it up in hand (selected),
// click it again to put it down; a selected object can then be used on a
// hotspot. Each object is painted as a small icon, drawn in code.

import { roundRect } from './hotspots.js';

const STRIP = { x: 0, y: 720, w: 1280, h: 80 };
const SLOT = 50;
const GAP = 12;
const START_X = 24;
const LABEL_H = 18;

/** Draw the strip and every object in it. */
export function drawInventoryStrip(ctx, state) {
  ctx.save();
  // Wooden bar.
  const g = ctx.createLinearGradient(0, STRIP.y, 0, STRIP.y + STRIP.h);
  g.addColorStop(0, '#4a3423');
  g.addColorStop(1, '#2c1e12');
  ctx.fillStyle = g;
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, STRIP.h);
  ctx.fillStyle = 'rgba(255, 214, 140, 0.35)';
  ctx.fillRect(STRIP.x, STRIP.y, STRIP.w, 2);
  // Label.
  ctx.fillStyle = '#d8c9a3';
  ctx.font = '700 13px Georgia, serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('POCKET', START_X, STRIP.y + LABEL_H / 2 + 2);
  // Slots.
  state.inventory.forEach((item, i) => {
    const x = START_X + i * (SLOT + GAP);
    const y = STRIP.y + LABEL_H + 4;
    const selected = state.selectedItem === item.id;
    ctx.fillStyle = selected ? 'rgba(255, 214, 140, 0.35)' : 'rgba(20, 12, 40, 0.55)';
    ctx.strokeStyle = selected ? '#ffd68c' : 'rgba(216, 169, 60, 0.55)';
    ctx.lineWidth = selected ? 3 : 1.5;
    roundRect(ctx, x, y, SLOT, SLOT, 9);
    ctx.fill();
    ctx.stroke();
    drawItemIcon(ctx, item.id, x + SLOT / 2, y + SLOT / 2);
  });
  // Hint about the selected object, or the general hint.
  ctx.fillStyle = '#e8dcc0';
  ctx.font = 'italic 15px Georgia, serif';
  const hint = state.selectedItem
    ? `${itemName(state)} in hand — click a hotspot to use it, or click it again to put it away.`
    : 'Click an object to hold it, then click a hotspot to use it. Tab cycles hotspots.';
  ctx.fillText(hint, START_X + state.inventory.length * (SLOT + GAP) + 8, STRIP.y + LABEL_H + 4 + SLOT / 2);
  ctx.restore();
}

function itemName(state) {
  const item = state.inventory.find((i) => i.id === state.selectedItem);
  return item ? item.name : '';
}

/** The object under a click on the strip, or null. */
export function inventoryHitTest(state, x, y) {
  if (y < STRIP.y + LABEL_H + 4 || y > STRIP.y + LABEL_H + 4 + SLOT) return null;
  for (let i = 0; i < state.inventory.length; i++) {
    const sx = START_X + i * (SLOT + GAP);
    if (x >= sx && x <= sx + SLOT) return state.inventory[i];
  }
  return null;
}

/** Paint one object's icon, centred at (cx, cy). */
export function drawItemIcon(ctx, id, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineWidth = 3;
  switch (id) {
    case 'lantern': {
      ctx.strokeStyle = '#d8a93c';
      ctx.fillStyle = 'rgba(255, 196, 100, 0.25)';
      ctx.beginPath();
      ctx.arc(0, -8, 5, Math.PI, 0);
      ctx.stroke();
      ctx.strokeRect(-11, -8, 22, 20);
      ctx.fillRect(-11, -8, 22, 20);
      ctx.fillStyle = '#ffd68c';
      ctx.beginPath();
      ctx.arc(0, 2, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#8a6a3b';
      ctx.beginPath();
      ctx.moveTo(-11, 14);
      ctx.lineTo(11, 14);
      ctx.stroke();
      break;
    }
    case 'note': {
      ctx.fillStyle = '#f2ead8';
      ctx.fillRect(-11, -13, 22, 26);
      ctx.strokeStyle = '#8a6a3b';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-11, -13, 22, 26);
      ctx.beginPath();
      ctx.moveTo(-7, -5);
      ctx.lineTo(7, -5);
      ctx.moveTo(-7, 1);
      ctx.lineTo(7, 1);
      ctx.moveTo(-7, 7);
      ctx.lineTo(3, 7);
      ctx.stroke();
      break;
    }
    case 'key': {
      ctx.strokeStyle = '#d8a93c';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(-8, 0, 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-1, 0);
      ctx.lineTo(16, 0);
      ctx.moveTo(10, 0);
      ctx.lineTo(10, 6);
      ctx.moveTo(15, 0);
      ctx.lineTo(15, 6);
      ctx.stroke();
      break;
    }
    case 'flask': {
      ctx.fillStyle = '#7a9a5a';
      ctx.beginPath();
      ctx.moveTo(-6, -12);
      ctx.lineTo(6, -12);
      ctx.lineTo(9, 2);
      ctx.quadraticCurveTo(9, 12, 0, 12);
      ctx.quadraticCurveTo(-9, 12, -9, 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#d8a93c';
      ctx.fillRect(-4, -15, 8, 4);
      ctx.fillStyle = 'rgba(255, 232, 150, 0.7)';
      ctx.fillRect(-6, 0, 12, 4);
      break;
    }
    case 'matches': {
      ctx.fillStyle = '#b23a2e';
      ctx.fillRect(-12, -9, 24, 18);
      ctx.fillStyle = '#f2ead8';
      ctx.fillRect(-12, -9, 24, 5);
      ctx.strokeStyle = '#f2ead8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-8, 12);
      ctx.lineTo(-2, 12);
      ctx.moveTo(2, 12);
      ctx.lineTo(8, 12);
      ctx.stroke();
      ctx.fillStyle = '#ffd68c';
      ctx.fillRect(-9, -2, 3, 8);
      ctx.fillRect(-3, -2, 3, 8);
      ctx.fillRect(3, -2, 3, 8);
      break;
    }
    default:
      break;
  }
  ctx.restore();
}
