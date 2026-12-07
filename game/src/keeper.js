// Pak Darma, the lighthouse keeper: his painted figure and the lines he
// speaks. His words change with what the player has already done, so he
// remembers every step of the puzzle.

import { progressStep } from './state.js';

/** The keeper's feet, where he stands on the cliff path. */
export const KEEPER_POS = { x: 430, y: 664 };

/** What Pak Darma says, keyed to the puzzle step the player has reached. */
export function keeperLine(state) {
  switch (progressStep(state)) {
    case 0:
      return 'Malam datang, Nak. Lampu mercusuar padam, dan kapal-kapal di laut buta arah. Kunci kuningan tergantung di samping pintu pondokku. Ambillah.';
    case 1:
      return 'Kau sudah bicara denganku, Nak. Kuncinya ada di samping pintu pondok. Peti tua di jalan setapak itu terkunci rapat.';
    case 2:
      return 'Kau dapat kuncinya! Peti tua di jalan setapak itu menyimpan minyak lampu dan korek. Buka petinya, Nak.';
    case 3:
      return 'Minyak dan korek sudah di tanganmu. Naiklah ke ruang lampu di puncak mercusuar, isi lampunya, lalu nyalakan.';
    case 4:
      return 'Minyak sudah terisi! Sekarang nyalakan lampunya dengan korek, Nak. Satu percikan saja.';
    default:
      return 'Terang! Kapal-kapal akan pulang dengan selamat malam ini. Terima kasih, Nak. Tanjung Senja berhutang budi padamu.';
  }
}

/** Draw Pak Darma: broad shoulders, a flat cap, a striped sailor shirt and a
    long coat, leaning on his walking stick, swaying gently as he breathes. */
export function drawKeeper(ctx, state, t) {
  const { x, y } = KEEPER_POS;
  const sway = 1.5 * Math.sin(t / 1100);
  const bob = 1.2 * Math.sin(t / 900);
  ctx.save();
  ctx.translate(x + sway, y + bob);
  // Soft shadow on the path.
  ctx.fillStyle = 'rgba(10, 8, 26, 0.4)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 42, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // Walking stick.
  ctx.strokeStyle = '#4a2f1a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(38, -96);
  ctx.lineTo(44, 0);
  ctx.stroke();
  // Long coat.
  ctx.fillStyle = '#33415e';
  ctx.beginPath();
  ctx.moveTo(-30, -96);
  ctx.quadraticCurveTo(-38, -40, -30, -4);
  ctx.lineTo(28, -4);
  ctx.quadraticCurveTo(36, -44, 28, -96);
  ctx.closePath();
  ctx.fill();
  // Coat buttons.
  ctx.fillStyle = '#d8a93c';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(-2, -78 + i * 22, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  // Striped sailor shirt at the collar.
  ctx.fillStyle = '#f2ead8';
  ctx.fillRect(-14, -104, 28, 12);
  ctx.fillStyle = '#33415e';
  ctx.fillRect(-14, -100, 28, 3);
  ctx.fillRect(-14, -94, 28, 3);
  // Arms: one resting, one holding the stick.
  ctx.strokeStyle = '#2c3850';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-26, -88);
  ctx.quadraticCurveTo(-40, -60, -30, -34);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(26, -88);
  ctx.quadraticCurveTo(38, -70, 38, -52);
  ctx.stroke();
  // Head.
  ctx.fillStyle = '#c98f66';
  ctx.beginPath();
  ctx.arc(0, -126, 17, 0, Math.PI * 2);
  ctx.fill();
  // White moustache and beard.
  ctx.fillStyle = '#e8e2d4';
  ctx.beginPath();
  ctx.ellipse(0, -114, 12, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-6, -118, 5, 3, -0.3, 0, Math.PI * 2);
  ctx.ellipse(6, -118, 5, 3, 0.3, 0, Math.PI * 2);
  ctx.fill();
  // Eyes, watching the dark sea.
  ctx.fillStyle = '#1c1445';
  ctx.beginPath();
  ctx.arc(-6, -130, 2, 0, Math.PI * 2);
  ctx.arc(6, -130, 2, 0, Math.PI * 2);
  ctx.fill();
  // Flat cap.
  ctx.fillStyle = '#22304a';
  ctx.beginPath();
  ctx.ellipse(0, -140, 20, 8, 0, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-20, -142, 40, 4);
  ctx.fillRect(-20, -142, 12, 3);
  ctx.restore();
}
