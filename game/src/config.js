// Shared numbers for The Twin Atlas: panel size, scoring and timing.
export const PANEL_W = 600;
export const PANEL_H = 540;

export const SCORE = {
  find: 300,          // base points for one difference
  comboStep: 50,      // extra per streak step, capped below
  comboCap: 5,
  wrongPenaltySeconds: 5,
  hintCost: 150,
  timeBonusPerSecond: 4,
  flawlessBonus: 500, // a plate finished with no wrong marks
};

export const HINTS_PER_PLATE = 3;
export const MARK_RADIUS = 34; // how close a click must land, in panel pixels
