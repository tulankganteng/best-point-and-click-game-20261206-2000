// Title and win overlays: the two full-screen panels that frame the game.
// The title invites the player in; the win overlay tells the ending.

import { roundRect } from './hotspots.js';

/** The title screen: the game's name over the dusk scene, click to begin. */
export function drawTitleOverlay(ctx, t) {
  ctx.save();
  ctx.fillStyle = 'rgba(14, 9, 32, 0.55)';
  ctx.fillRect(0, 0, 1280, 800);
  const bob = 3 * Math.sin(t / 700);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd68c';
  ctx.font = '700 64px Georgia, serif';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
  ctx.shadowBlur = 18;
  ctx.fillText('The Last Light', 640, 250 + bob);
  ctx.fillText('of Tanjung Senja', 640, 326 + bob);
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#f4ead2';
  ctx.font = 'italic 24px Georgia, serif';
  ctx.fillText('A point-and-click tale of a lighthouse, a key, and one last flame.', 640, 396 + bob);
  // Begin button.
  const pulse = 0.7 + 0.3 * Math.sin(t / 400);
  ctx.fillStyle = `rgba(216, 169, 60, ${pulse})`;
  roundRect(ctx, 500, 460, 280, 62, 12);
  ctx.fill();
  ctx.strokeStyle = '#ffd68c';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#241a10';
  ctx.font = '700 26px Georgia, serif';
  ctx.fillText('Begin the evening', 640, 500);
  ctx.fillStyle = 'rgba(244, 234, 210, 0.75)';
  ctx.font = '16px Georgia, serif';
  ctx.fillText('Click hotspots to explore. Talk to Pak Darma. Light the beacon before the ships are lost.', 640, 580);
  ctx.fillText('Esc closes dialogue  ·  Tab cycles hotspots  ·  Click an object, then a hotspot, to use it.', 640, 612);
  ctx.textAlign = 'left';
  ctx.restore();
}

/** The win screen: the beacon is lit and the story ends. */
export function drawWinOverlay(ctx, t) {
  ctx.save();
  ctx.fillStyle = 'rgba(14, 9, 32, 0.45)';
  ctx.fillRect(0, 0, 1280, 800);
  const bob = 3 * Math.sin(t / 700);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd68c';
  ctx.font = '700 58px Georgia, serif';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
  ctx.shadowBlur = 18;
  ctx.fillText('The Beacon Burns Again', 640, 240 + bob);
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#f4ead2';
  ctx.font = 'italic 24px Georgia, serif';
  ctx.fillText('Out at sea, the ships turn toward the light.', 640, 306 + bob);
  ctx.fillText('Pak Darma laughs, and Tanjung Senja is safe for one more night.', 640, 342 + bob);
  ctx.font = '20px Georgia, serif';
  ctx.fillText('Thank you for playing. The last light was yours to kindle.', 640, 402 + bob);
  // Play-again button.
  const pulse = 0.7 + 0.3 * Math.sin(t / 400);
  ctx.fillStyle = `rgba(216, 169, 60, ${pulse})`;
  roundRect(ctx, 520, 460, 240, 58, 12);
  ctx.fill();
  ctx.strokeStyle = '#ffd68c';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#241a10';
  ctx.font = '700 24px Georgia, serif';
  ctx.fillText('Play again', 640, 498);
  ctx.textAlign = 'left';
  ctx.restore();
}

/** The play-again button's rectangle, for click handling. */
export const PLAY_AGAIN_RECT = { x: 520, y: 460, w: 240, h: 58 };

/** The begin button's rectangle, for click handling. */
export const BEGIN_RECT = { x: 500, y: 460, w: 280, h: 62 };

export function inRect(x, y, rect) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}
