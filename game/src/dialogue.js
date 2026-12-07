// The dialogue box: a parchment panel at the bottom of the screen that
// shows one line at a time, with the speaker's name. Click it, or press Esc,
// to close it.

import { roundRect } from './hotspots.js';

export function openDialogue(state, speaker, text) {
  state.dialogue = { speaker, text };
}

export function closeDialogue(state) {
  state.dialogue = null;
}

export function isDialogueOpen(state) {
  return state.dialogue !== null;
}

const BOX = { x: 120, y: 596, w: 1040, h: 112 };

/** Draw the open dialogue box, or nothing when no line is showing. */
export function drawDialogueBox(ctx, state) {
  if (!state.dialogue) return;
  ctx.save();
  ctx.fillStyle = 'rgba(16, 10, 36, 0.92)';
  ctx.strokeStyle = 'rgba(255, 214, 140, 0.8)';
  ctx.lineWidth = 2;
  roundRect(ctx, BOX.x, BOX.y, BOX.w, BOX.h, 12);
  ctx.fill();
  ctx.stroke();
  // Speaker's name tab.
  ctx.fillStyle = '#d8a93c';
  roundRect(ctx, BOX.x + 18, BOX.y - 14, 190, 30, 8);
  ctx.fill();
  ctx.fillStyle = '#241a10';
  ctx.font = '700 17px Georgia, serif';
  ctx.textBaseline = 'middle';
  ctx.fillText(state.dialogue.speaker, BOX.x + 32, BOX.y + 2);
  // The line itself, wrapped to two lines.
  ctx.fillStyle = '#f4ead2';
  ctx.font = '19px Georgia, serif';
  wrapText(ctx, state.dialogue.text, BOX.x + 28, BOX.y + 42, BOX.w - 56, 27);
  // A small "click to continue" hint.
  ctx.fillStyle = 'rgba(244, 234, 210, 0.6)';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillText('click to continue', BOX.x + BOX.w - 140, BOX.y + BOX.h - 16);
  ctx.restore();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let lineY = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, lineY);
      line = word;
      lineY += lineHeight;
    } else {
      line = test;
    }
  }
  ctx.fillText(line, x, lineY);
}

/** True when a click at (x, y) lands on the dialogue box. */
export function dialogueHitTest(x, y) {
  return x >= BOX.x && x <= BOX.x + BOX.w && y >= BOX.y && y <= BOX.y + BOX.h;
}
