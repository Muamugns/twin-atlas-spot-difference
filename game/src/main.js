// Entry point: start the atlas, or freeze a named moment for screenshots
// (?shot=harbor|market|observatory|library|desert|title).
import { initGame, startLevel, showTitle, applyShot } from './game.js';

initGame();
const shot = new URLSearchParams(window.location.search).get('shot');
if (shot) {
  applyShot(shot);
} else {
  startLevel(0, false);
  showTitle();
}
