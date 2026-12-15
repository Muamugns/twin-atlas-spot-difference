// The six plates of the atlas, in order. Each difference names the flag
// its painter reads, where it sits in panel coordinates, and what the
// player is told when they find it.
import { paintHarborDawn, paintNightMarket, paintObservatory } from './scenes-a.js';
import { paintGlasshouse, paintLibrary, paintDesert } from './scenes-b.js';

export const LEVELS = [
  {
    name: 'Plate I · Harbor Dawn',
    sub: 'two harbors, one secret',
    seconds: 150,
    paint: paintHarborDawn,
    differences: [
      { flag: 'lighthouseBand', x: 92, y: 305, label: 'the lighthouse band changed colour' },
      { flag: 'sailEmblem', x: 324, y: 346, label: 'the sail emblem is a star now' },
      { flag: 'gullMissing', x: 452, y: 104, label: 'a gull has flown away' },
      { flag: 'lanternDark', x: 528, y: 414, label: 'the pier lantern went dark' },
      { flag: 'houseWindow', x: 557, y: 329, label: 'a shore window lit up' },
    ],
  },
  {
    name: 'Plate II · Night Market',
    sub: 'lanterns, silk and one sly cat',
    seconds: 165,
    paint: paintNightMarket,
    differences: [
      { flag: 'greatLantern', x: 300, y: 168, label: 'the great lantern turned jade' },
      { flag: 'signGlyph', x: 132, y: 328, label: 'the tea stall sells peas now' },
      { flag: 'fullMoon', x: 522, y: 74, label: 'the moon filled in' },
      { flag: 'awningStripe', x: 460, y: 287, label: 'an awning stripe turned gold' },
      { flag: 'fruitPile', x: 205, y: 468, label: 'oranges became green apples' },
      { flag: 'catTail', x: 516, y: 420, label: "the market cat's tail dropped" },
    ],
  },
  {
    name: 'Plate III · Alpine Observatory',
    sub: 'aurora, snow and a wandering telescope',
    seconds: 190,
    paint: paintObservatory,
    differences: [
      { flag: 'extraStar', x: 150, y: 128, label: 'a new star joined the dipper' },
      { flag: 'telescopeAngle', x: 312, y: 222, label: 'the telescope swung upward' },
      { flag: 'domeSlit', x: 376, y: 282, label: 'the dome slit closed' },
      { flag: 'flagColor', x: 468, y: 267, label: 'the dome flag turned gold' },
      { flag: 'cabinWindow', x: 123, y: 432, label: 'the cabin window went dark' },
      { flag: 'pineSnow', x: 508, y: 408, label: 'a pine shook off its snow' },
      { flag: 'sledColor', x: 262, y: 490, label: 'the sled was repainted teal' },
    ],
  },
  {
    name: 'Plate IV · Botanical Glasshouse',
    sub: 'butterflies over the fountain',
    seconds: 190,
    paint: paintGlasshouse,
    differences: [
      { flag: 'vineLeaf', x: 76, y: 109, label: 'a vine leaf is missing' },
      { flag: 'butterflyWings', x: 424, y: 158, label: "a butterfly's wings turned violet" },
      { flag: 'beeMissing', x: 238, y: 262, label: 'the bee left its rounds' },
      { flag: 'flowerColor', x: 112, y: 352, label: 'the pink blooms turned blue' },
      { flag: 'fountainArc', x: 362, y: 420, label: 'one fountain arc dried up' },
      { flag: 'potStripe', x: 492, y: 464, label: 'the flowerpot lost its stripe' },
      { flag: 'wateringCan', x: 549, y: 494, label: 'the watering can turned red' },
    ],
  },
  {
    name: 'Plate V · Clockwork Library',
    sub: 'gears, globes and a sleeping cat',
    seconds: 220,
    paint: paintLibrary,
    differences: [
      { flag: 'clockHands', x: 300, y: 40, label: 'the clock tells another time' },
      { flag: 'bookSpine', x: 82, y: 262, label: 'a book spine changed colour' },
      { flag: 'gearMissing', x: 516, y: 168, label: 'a small gear vanished' },
      { flag: 'ladderRung', x: 238, y: 286, label: 'the ladder lost a rung' },
      { flag: 'globeBlob', x: 448, y: 404, label: 'a continent turned pink' },
      { flag: 'candleOut', x: 377, y: 399, label: 'the candle blew out' },
      { flag: 'bookStack', x: 84, y: 443, label: 'the book stack lost its top book' },
      { flag: 'catEyes', x: 218, y: 488, label: 'the library cat opened its eyes' },
    ],
  },
  {
    name: 'Plate VI · Desert Caravan',
    sub: 'dusk, dunes and one patient camel',
    seconds: 220,
    paint: paintDesert,
    differences: [
      { flag: 'extraStar', x: 424, y: 76, label: 'the first star appeared early' },
      { flag: 'birdMissing', x: 186, y: 92, label: 'a homeward bird is missing' },
      { flag: 'palmFrond', x: 82, y: 262, label: 'the palm lost a frond' },
      { flag: 'tentFlag', x: 486, y: 304, label: 'the tent flag changed colour' },
      { flag: 'tentLantern', x: 420, y: 378, label: 'the tent lantern went dark' },
      { flag: 'saddleColor', x: 274, y: 408, label: "the camel's blanket turned teal" },
      { flag: 'rugStripe', x: 322, y: 527, label: 'the rug stripe changed colour' },
      { flag: 'potPattern', x: 522, y: 500, label: "a pot's zigzag became dots" },
    ],
  },
];
