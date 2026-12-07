// paintScene draws the whole dusk coast of Tanjung Senja on the canvas:
// sky, sea, cliffs, the striped lighthouse, the keeper's cottage and the old
// chest. Everything is drawn in code with gradients and shapes; no images.

const W = 1280;
const H = 800;
const HORIZON = 470;

/** The lamp-room window, used by the beam and the lamp hotspot. */
export const LAMP = { x: 1080, y: 148 };

function skyGradient(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, HORIZON);
  g.addColorStop(0, '#1c1445');
  g.addColorStop(0.45, '#4a2a63');
  g.addColorStop(0.78, '#b45a3c');
  g.addColorStop(1, '#e8863a');
  return g;
}

function drawStars(ctx, t) {
  ctx.save();
  for (let i = 0; i < 70; i++) {
    const x = (i * 173 + 41) % W;
    const y = (i * 97 + 23) % 240;
    const tw = 0.35 + 0.3 * Math.sin(t / 900 + i);
    ctx.globalAlpha = Math.max(0.1, tw);
    ctx.fillStyle = '#fff6d8';
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.restore();
}

function drawSun(ctx) {
  const g = ctx.createRadialGradient(300, 430, 8, 300, 430, 120);
  g.addColorStop(0, 'rgba(255, 214, 140, 0.95)');
  g.addColorStop(0.35, 'rgba(255, 166, 88, 0.55)');
  g.addColorStop(1, 'rgba(255, 166, 88, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(160, 290, 280, 280);
  ctx.fillStyle = '#ffd68c';
  ctx.beginPath();
  ctx.arc(300, 432, 34, 0, Math.PI * 2);
  ctx.fill();
  // The sun dips into the sea: a flat cut at the horizon.
  ctx.fillStyle = '#e8863a';
  ctx.fillRect(260, HORIZON - 2, 80, 6);
}

function drawClouds(ctx, t) {
  ctx.save();
  ctx.fillStyle = 'rgba(58, 32, 78, 0.55)';
  const drift = (t / 60) % 1400;
  for (let i = 0; i < 4; i++) {
    const cx = ((i * 360 + drift) % 1500) - 110;
    const cy = 90 + i * 62;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 120, 20, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 70, cy + 8, 80, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawSea(ctx, t) {
  const g = ctx.createLinearGradient(0, HORIZON, 0, 660);
  g.addColorStop(0, '#c96a3e');
  g.addColorStop(0.25, '#5a3a5e');
  g.addColorStop(1, '#16283f');
  ctx.fillStyle = g;
  ctx.fillRect(0, HORIZON, W, 200);
  // Sun glitter on the water.
  ctx.save();
  ctx.fillStyle = 'rgba(255, 196, 110, 0.22)';
  for (let i = 0; i < 10; i++) {
    const y = HORIZON + 12 + i * 13;
    const w = 70 - i * 5 + 10 * Math.sin(t / 500 + i * 1.7);
    ctx.fillRect(300 - w / 2, y, w, 3);
  }
  // Slow rolling waves.
  ctx.strokeStyle = 'rgba(190, 220, 255, 0.28)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row++) {
    ctx.beginPath();
    const y = 510 + row * 34;
    for (let x = 0; x <= W; x += 16) {
      const yy = y + 5 * Math.sin(x / 90 + t / 700 + row * 2);
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  ctx.restore();
  drawShip(ctx, t);
}

function drawShip(ctx, t) {
  // A distant fishing boat heading for the light, bobbing on the swell.
  const bob = 3 * Math.sin(t / 800);
  const x = 700 + 12 * Math.sin(t / 9000);
  const y = 500 + bob;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#120e26';
  ctx.beginPath();
  ctx.moveTo(-34, 0);
  ctx.lineTo(34, 0);
  ctx.lineTo(22, 12);
  ctx.lineTo(-22, 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(-2, -30, 3, 30);
  ctx.beginPath();
  ctx.moveTo(2, -30);
  ctx.lineTo(26, -4);
  ctx.lineTo(2, -4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd68c';
  ctx.fillRect(-14, -6, 5, 5);
  ctx.restore();
}

function drawCliff(ctx) {
  const g = ctx.createLinearGradient(0, 600, 0, H);
  g.addColorStop(0, '#3a2c4e');
  g.addColorStop(1, '#191230');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, 640);
  ctx.quadraticCurveTo(220, 590, 480, 622);
  ctx.quadraticCurveTo(760, 650, 1000, 612);
  ctx.quadraticCurveTo(1160, 596, 1280, 620);
  ctx.lineTo(1280, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();
  // Pale cliff path from the cottage to the lighthouse.
  ctx.fillStyle = '#6b5578';
  ctx.beginPath();
  ctx.moveTo(300, 700);
  ctx.quadraticCurveTo(640, 640, 1010, 690);
  ctx.lineTo(1010, 716);
  ctx.quadraticCurveTo(640, 672, 300, 724);
  ctx.closePath();
  ctx.fill();
  // Tufts of dry grass.
  ctx.strokeStyle = '#7d6a4a';
  ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const x = (i * 137 + 53) % 1260;
    const y = 640 + ((i * 61) % 120);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 4, y - 12);
    ctx.moveTo(x, y);
    ctx.lineTo(x + 5, y - 10);
    ctx.stroke();
  }
}

function drawCottage(ctx, t) {
  // Walls.
  ctx.fillStyle = '#d9b48a';
  ctx.fillRect(70, 470, 230, 170);
  // Timber framing.
  ctx.fillStyle = '#5d3f2a';
  ctx.fillRect(70, 470, 230, 10);
  ctx.fillRect(70, 550, 230, 8);
  ctx.fillRect(160, 470, 10, 170);
  // Thatched roof.
  ctx.fillStyle = '#8a6a3b';
  ctx.beginPath();
  ctx.moveTo(48, 478);
  ctx.lineTo(185, 386);
  ctx.lineTo(322, 478);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#6b4d28';
  ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(90 + i * 38, 452 - i * 12);
    ctx.lineTo(120 + i * 34, 470);
    ctx.stroke();
  }
  // Door.
  ctx.fillStyle = '#4a2f1d';
  ctx.fillRect(196, 540, 58, 100);
  ctx.fillStyle = '#ffd68c';
  ctx.beginPath();
  ctx.arc(244, 592, 4, 0, Math.PI * 2);
  ctx.fill();
  // Warm window, flickering gently.
  const flick = 0.75 + 0.15 * Math.sin(t / 300) + 0.05 * Math.sin(t / 97);
  ctx.fillStyle = `rgba(255, 196, 100, ${flick})`;
  ctx.fillRect(96, 500, 44, 44);
  ctx.strokeStyle = '#5d3f2a';
  ctx.lineWidth = 4;
  ctx.strokeRect(96, 500, 44, 44);
  ctx.beginPath();
  ctx.moveTo(118, 500);
  ctx.lineTo(118, 544);
  ctx.moveTo(96, 522);
  ctx.lineTo(140, 522);
  ctx.stroke();
  // Chimney with drifting smoke.
  ctx.fillStyle = '#7a6a72';
  ctx.fillRect(268, 400, 26, 62);
  ctx.fillStyle = 'rgba(220, 210, 220, 0.35)';
  for (let i = 0; i < 3; i++) {
    const sy = 392 - ((t / 22 + i * 26) % 78);
    const sx = 281 + 10 * Math.sin(t / 900 + i * 2);
    ctx.beginPath();
    ctx.arc(sx, sy, 7 + i * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  // The brass key hangs on a hook beside the door.
  drawKeyHook(ctx, t);
}

function drawKeyHook(ctx, t) {
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(282, 496);
  ctx.lineTo(282, 512);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(282, 516, 5, 0, Math.PI * 1.5);
  ctx.stroke();
}

function drawChest(ctx, state, t) {
  const x = 560;
  const y = 596;
  ctx.save();
  ctx.translate(x, y);
  // Body.
  const body = ctx.createLinearGradient(0, 0, 0, 64);
  body.addColorStop(0, '#7a5230');
  body.addColorStop(1, '#4a2f1a');
  ctx.fillStyle = body;
  ctx.fillRect(0, 16, 130, 56);
  // Lid: closed, or swung open once the key has turned.
  if (state.chestOpen) {
    ctx.fillStyle = '#8a5f36';
    ctx.save();
    ctx.translate(0, 16);
    ctx.rotate(-0.7);
    ctx.fillRect(0, -14, 130, 18);
    ctx.restore();
    // Warm glow from the treasures inside.
    const glow = ctx.createRadialGradient(65, 10, 4, 65, 10, 70);
    glow.addColorStop(0, 'rgba(255, 214, 140, 0.5)');
    glow.addColorStop(1, 'rgba(255, 214, 140, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(-10, -50, 150, 90);
  } else {
    ctx.fillStyle = '#8a5f36';
    ctx.beginPath();
    ctx.moveTo(0, 18);
    ctx.quadraticCurveTo(65, -16, 130, 18);
    ctx.lineTo(130, 20);
    ctx.lineTo(0, 20);
    ctx.closePath();
    ctx.fill();
    // Brass lock.
    ctx.fillStyle = '#d8a93c';
    ctx.fillRect(56, 14, 18, 20);
    ctx.beginPath();
    ctx.arc(65, 14, 8, Math.PI, 0);
    ctx.strokeStyle = '#d8a93c';
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  // Iron bands.
  ctx.fillStyle = '#2c2c34';
  ctx.fillRect(14, 14, 8, 58);
  ctx.fillRect(108, 14, 8, 58);
  ctx.restore();
}

function drawLighthouse(ctx, state, t) {
  const x = 1010;
  // Tower: white with red bands, tapering upward.
  ctx.fillStyle = '#f2ead8';
  ctx.beginPath();
  ctx.moveTo(x, 640);
  ctx.lineTo(x + 30, 190);
  ctx.lineTo(x + 110, 190);
  ctx.lineTo(x + 140, 640);
  ctx.closePath();
  ctx.fill();
  // Red bands, following the tower's taper.
  const leftEdge = (y) => x + (640 - y) / 15;
  const rightEdge = (y) => x + 140 - (640 - y) / 15;
  ctx.fillStyle = '#b23a2e';
  for (let i = 0; i < 3; i++) {
    const top = 300 + i * 110;
    ctx.beginPath();
    ctx.moveTo(leftEdge(top) + 4, top);
    ctx.lineTo(rightEdge(top) - 4, top);
    ctx.lineTo(rightEdge(top + 52) - 4, top + 52);
    ctx.lineTo(leftEdge(top + 52) + 4, top + 52);
    ctx.closePath();
    ctx.fill();
  }
  // Gallery railing.
  ctx.strokeStyle = '#2c2c34';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x + 18, 190);
  ctx.lineTo(x + 122, 190);
  ctx.stroke();
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(x + 24 + i * 19, 190);
    ctx.lineTo(x + 24 + i * 19, 172);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(x + 18, 172);
  ctx.lineTo(x + 122, 172);
  ctx.stroke();
  // Lamp room.
  ctx.fillStyle = '#2c2c34';
  ctx.fillRect(x + 30, 108, 80, 64);
  const litGlow = state.lit
    ? 0.85 + 0.15 * Math.sin(t / 160)
    : 0.25;
  ctx.fillStyle = state.lit
    ? `rgba(255, 224, 130, ${litGlow})`
    : 'rgba(120, 140, 170, 0.5)';
  ctx.fillRect(x + 38, 116, 64, 48);
  ctx.strokeStyle = '#2c2c34';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(LAMP.x, 116);
  ctx.lineTo(LAMP.x, 164);
  ctx.stroke();
  // Roof cap.
  ctx.fillStyle = '#b23a2e';
  ctx.beginPath();
  ctx.moveTo(x + 24, 108);
  ctx.lineTo(LAMP.x, 78);
  ctx.lineTo(x + 116, 108);
  ctx.closePath();
  ctx.fill();
  if (state.lit) drawBeam(ctx, t);
}

function drawBeam(ctx, t) {
  // The beacon sweeps slowly across the dusk sky and the sea.
  const angle = -0.5 + 0.55 * Math.sin(t / 2600);
  ctx.save();
  ctx.translate(LAMP.x, LAMP.y);
  ctx.rotate(angle);
  const g = ctx.createLinearGradient(0, 0, -760, 0);
  g.addColorStop(0, 'rgba(255, 232, 150, 0.55)');
  g.addColorStop(1, 'rgba(255, 232, 150, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.lineTo(-760, -110);
  ctx.lineTo(-760, 110);
  ctx.lineTo(0, 14);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // Halo around the lamp room.
  const halo = ctx.createRadialGradient(LAMP.x, LAMP.y, 6, LAMP.x, LAMP.y, 130);
  halo.addColorStop(0, 'rgba(255, 232, 150, 0.6)');
  halo.addColorStop(1, 'rgba(255, 232, 150, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(LAMP.x - 130, LAMP.y - 130, 260, 260);
}

function drawFireflies(ctx, t) {
  ctx.save();
  ctx.fillStyle = '#ffe98c';
  for (let i = 0; i < 12; i++) {
    const x = 340 + 260 * Math.sin(t / 2400 + i * 1.3) + 40 * Math.sin(t / 700 + i);
    const y = 560 + 60 * Math.cos(t / 1900 + i * 2.1);
    ctx.globalAlpha = 0.25 + 0.4 * Math.abs(Math.sin(t / 500 + i));
    ctx.beginPath();
    ctx.arc(x, y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** Paint the whole scene. `state` decides the chest, the beam and the key. */
export function paintScene(ctx, state, t) {
  ctx.fillStyle = skyGradient(ctx);
  ctx.fillRect(0, 0, W, HORIZON);
  drawStars(ctx, t);
  drawSun(ctx);
  drawClouds(ctx, t);
  drawSea(ctx, t);
  drawCliff(ctx);
  drawCottage(ctx, t);
  drawChest(ctx, state, t);
  drawLighthouse(ctx, state, t);
  drawFireflies(ctx, t);
}
