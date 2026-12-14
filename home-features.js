import { initCatInvestigation } from './cat-game.js';
import { initSecurityLab } from './signal-arcade.js';
import { initProjectConstellation } from './project-constellation.js';

export function initHomeFeatures(motionEnabled) {
  initCatInvestigation(motionEnabled);
  initSecurityLab(motionEnabled);
  initProjectConstellation(motionEnabled);
}
