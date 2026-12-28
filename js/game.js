/**
 * Authentic Chrome Dinosaur (T-Rex Runner) & Standalone Variants Game Engine.
 * Supports 6 completely distinct game worlds & pixel-art characters:
 *   - 'classic' : Original monochrome chrome://dino T-Rex
 *   - 'night'   : Blue T-Rex on pitch-black starry night sky
 *   - 'color'   : Coral-orange T-Rex, green cacti, golden sand ground, sky clouds
 *   - 'dina'    : Pink female T-Rex with expressive eye, eyelashes & bow
 *   - 'batman'  : Pixel-art Batman superhero vs. Joker villains, bombs & bats
 *   - 'joker'   : Pixel-art Joker vs. barricades, Bat-crates & Batarangs
 *
 * Speed multiplier button has been removed; all games run at authentic 1x
 * progressive arcade pace. High scores are tracked separately per game variant.
 */

import {
  drawSprite,
  drawPlayerSprite,
  drawObstacleSprite,
  drawPixelText,
  drawRestartIcon,
  drawMoon,
  drawStar,
  drawGothamSkyline,
  drawAsphaltRoad,
  drawKonohaBackground,
  drawSquidBackground,
  drawWednesdayBackground,
  drawGodzillaBackground,
  drawHalloweenBackground,
  drawSantaBackground,
  drawMarioBackground,
  drawMarioGround,
  drawSnowGround,
  drawWorldParticles,
} from './sprites.js?v=2';

export const GAME_WIDTH = 600;
export const GAME_HEIGHT = 150;

export const VARIANTS = [
  'classic',
  'night',
  'color',
  'batman',
  'joker',
  'dina',
  'naruto',
  'squidgame',
  'wednesday',
  'godzilla',
  'halloween',
  'santa',
  'mario',
];

const HERO_VARIANTS = new Set([
  'batman',
  'joker',
  'naruto',
  'squidgame',
  'wednesday',
  'halloween',
  'santa',
  'mario',
]);

const ALWAYS_NIGHT_VARIANTS = new Set([
  'batman',
  'night',
  'wednesday',
  'halloween',
  'godzilla',
  'santa',
]);

const CONFIG = {
  ACCELERATION: 0.001,
  SPEED: 6,
  MAX_SPEED: 13,
  GRAVITY: 0.62,
  INITIAL_JUMP_VELOCITY: -10.4,
  DROP_GRAVITY_MULT: 3.1,
  JUMP_CUT_VELOCITY: -4.6,
  CLEAR_TIME: 2400,
  GAMEOVER_CLEAR_TIME: 700,
  DISTANCE_COEFFICIENT: 0.025,
  ACHIEVEMENT_INTERVAL: 100,
  INVERT_DISTANCE: 700,
  MAX_OBSTACLE_DUPLICATION: 2,
  PTERO_MIN_SPEED: 8.5,
  CLOUD_FREQUENCY: 0.5,
  MAX_CLOUDS: 6,
  GROUND_LINE_Y: 130,
  GROUND_FEET_Y: 133,
  DINO_X: 38,
  DINO_RUN_HEIGHT: 42,
  DINO_DUCK_HEIGHT: 26,
  GAP_COEFFICIENT: 0.6,
  FRAME_MS: 1000 / 60,
  MAX_DELTA_MS: 50,
};

// Fair inner-forgiving hitboxes
const DINO_HITBOX_RUN = [
  { x: 20, y: 2, w: 18, h: 11 },
  { x: 10, y: 14, w: 18, h: 17 },
  { x: 6, y: 18, w: 6, h: 8 },
  { x: 11, y: 31, w: 12, h: 9 },
];

const HERO_HITBOX_RUN = [
  { x: 16, y: 2, w: 14, h: 11 },
  { x: 12, y: 13, w: 18, h: 18 },
  { x: 13, y: 31, w: 14, h: 9 },
];

const DINO_HITBOX_DUCK = [
  { x: 43, y: 2, w: 13, h: 10 },
  { x: 6, y: 6, w: 38, h: 11 },
  { x: 10, y: 17, w: 22, h: 8 },
];

const HERO_HITBOX_DUCK = [
  { x: 14, y: 4, w: 24, h: 13 },
  { x: 16, y: 16, w: 18, h: 9 },
];

const MARIO_HITBOX_RUN = [
  { x: 12, y: 10, w: 16, h: 12 },
  { x: 11, y: 22, w: 18, h: 10 },
  { x: 10, y: 32, w: 18, h: 7 },
];

const MARIO_HITBOX_DUCK = [
  { x: 13, y: 6, w: 21, h: 11 },
  { x: 11, y: 17, w: 22, h: 6 },
];

const PTERO_HITBOX_UP = [
  { x: 4, y: 14, w: 12, h: 6 },
  { x: 16, y: 12, w: 20, h: 9 },
  { x: 16, y: 2, w: 9, h: 10 },
];

const PTERO_HITBOX_DOWN = [
  { x: 4, y: 15, w: 12, h: 6 },
  { x: 16, y: 15, w: 20, h: 8 },
  { x: 16, y: 22, w: 9, h: 8 },
];

const OBSTACLE_TYPES = {
  CACTUS_SMALL: {
    type: 'CACTUS_SMALL',
    sprite: 'cactusSmall',
    unitWidth: 18,
    height: 36,
    multipleSpeed: 4,
    minSpeed: 0,
    minGap: 120,
    unitBoxes: [
      { x: 5, y: 6, w: 8, h: 29 },
      { x: 1, y: 10, w: 5, h: 10 },
      { x: 13, y: 11, w: 4, h: 9 },
    ],
  },
  CACTUS_LARGE: {
    type: 'CACTUS_LARGE',
    sprite: 'cactusLarge',
    unitWidth: 24,
    height: 50,
    multipleSpeed: 7,
    minSpeed: 0,
    minGap: 130,
    unitBoxes: [
      { x: 6, y: 10, w: 12, h: 39 },
      { x: 2, y: 16, w: 6, h: 12 },
      { x: 17, y: 16, w: 5, h: 12 },
    ],
  },
  PTERODACTYL: {
    type: 'PTERODACTYL',
    sprite: 'pteroUp',
    unitWidth: 46,
    height: 38,
    multipleSpeed: 999,
    minSpeed: CONFIG.PTERO_MIN_SPEED,
    minGap: 155,
    yOffsets: [78, 58, 36],
  },
};

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbStr(c) {
  return `rgb(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])})`;
}

// Distinct world palettes for all 6 standalone games
const PALETTES = {
  classic: {
    light: {
      day: {
        bg: hexToRgb('#ffffff'),
        fg: hexToRgb('#535353'),
        dim: hexToRgb('#757575'),
        cloud: hexToRgb('#dcdcdc'),
        moon: hexToRgb('#535353'),
        star: hexToRgb('#535353'),
        obs: hexToRgb('#535353'),
        ground: hexToRgb('#535353'),
      },
      night: {
        bg: hexToRgb('#202124'),
        fg: hexToRgb('#dadce0'),
        dim: hexToRgb('#acacac'),
        cloud: hexToRgb('#3c4043'),
        moon: hexToRgb('#dadce0'),
        star: hexToRgb('#dadce0'),
        obs: hexToRgb('#acacac'),
        ground: hexToRgb('#acacac'),
      },
    },
    dark: {
      day: {
        bg: hexToRgb('#202124'),
        fg: hexToRgb('#dadce0'),
        dim: hexToRgb('#acacac'),
        cloud: hexToRgb('#3c4043'),
        moon: hexToRgb('#dadce0'),
        star: hexToRgb('#dadce0'),
        obs: hexToRgb('#acacac'),
        ground: hexToRgb('#acacac'),
      },
      night: {
        bg: hexToRgb('#ffffff'),
        fg: hexToRgb('#535353'),
        dim: hexToRgb('#757575'),
        cloud: hexToRgb('#dcdcdc'),
        moon: hexToRgb('#535353'),
        star: hexToRgb('#535353'),
        obs: hexToRgb('#535353'),
        ground: hexToRgb('#535353'),
      },
    },
  },
  night: {
    light: {
      day: {
        bg: hexToRgb('#000000'),
        fg: hexToRgb('#2577c4'),
        dim: hexToRgb('#94a3b8'),
        cloud: hexToRgb('#263244'),
        moon: hexToRgb('#e2e8f0'),
        star: hexToRgb('#cbd5e1'),
        obs: hexToRgb('#cbd5e1'),
        ground: hexToRgb('#94a3b8'),
        ptero: '#93c5fd',
      },
      night: {
        bg: hexToRgb('#0a1020'),
        fg: hexToRgb('#38bdf8'),
        dim: hexToRgb('#cbd5e1'),
        cloud: hexToRgb('#1e293b'),
        moon: hexToRgb('#f8fafc'),
        star: hexToRgb('#e0f2fe'),
        obs: hexToRgb('#e2e8f0'),
        ground: hexToRgb('#cbd5e1'),
        ptero: '#bae6fd',
      },
    },
    dark: {
      day: {
        bg: hexToRgb('#000000'),
        fg: hexToRgb('#2577c4'),
        dim: hexToRgb('#94a3b8'),
        cloud: hexToRgb('#263244'),
        moon: hexToRgb('#e2e8f0'),
        star: hexToRgb('#cbd5e1'),
        obs: hexToRgb('#cbd5e1'),
        ground: hexToRgb('#94a3b8'),
        ptero: '#93c5fd',
      },
      night: {
        bg: hexToRgb('#0a1020'),
        fg: hexToRgb('#38bdf8'),
        dim: hexToRgb('#cbd5e1'),
        cloud: hexToRgb('#1e293b'),
        moon: hexToRgb('#f8fafc'),
        star: hexToRgb('#e0f2fe'),
        obs: hexToRgb('#e2e8f0'),
        ground: hexToRgb('#cbd5e1'),
        ptero: '#bae6fd',
      },
    },
  },
  color: {
    light: {
      day: {
        bg: hexToRgb('#ffffff'),
        fg: hexToRgb('#f9734d'),
        dim: hexToRgb('#7c6a58'),
        cloud: hexToRgb('#bfdbfe'),
        moon: hexToRgb('#f59e0b'),
        star: hexToRgb('#f59e0b'),
        obs: hexToRgb('#16a34a'),
        ground: hexToRgb('#d4a72c'),
        ptero: '#0f766e',
      },
      night: {
        bg: hexToRgb('#1e293b'),
        fg: hexToRgb('#fb923c'),
        dim: hexToRgb('#cbd5e1'),
        cloud: hexToRgb('#334155'),
        moon: hexToRgb('#fde68a'),
        star: hexToRgb('#fef08a'),
        obs: hexToRgb('#4ade80'),
        ground: hexToRgb('#eab308'),
        ptero: '#5eead4',
      },
    },
    dark: {
      day: {
        bg: hexToRgb('#162032'),
        fg: hexToRgb('#fb923c'),
        dim: hexToRgb('#cbd5e1'),
        cloud: hexToRgb('#2d3e59'),
        moon: hexToRgb('#fde68a'),
        star: hexToRgb('#fef08a'),
        obs: hexToRgb('#4ade80'),
        ground: hexToRgb('#eab308'),
        ptero: '#5eead4',
      },
      night: {
        bg: hexToRgb('#fffdf7'),
        fg: hexToRgb('#f9734d'),
        dim: hexToRgb('#7c6a58'),
        cloud: hexToRgb('#bfdbfe'),
        moon: hexToRgb('#f59e0b'),
        star: hexToRgb('#f59e0b'),
        obs: hexToRgb('#16a34a'),
        ground: hexToRgb('#d4a72c'),
        ptero: '#0f766e',
      },
    },
  },
  dina: {
    light: {
      day: {
        bg: hexToRgb('#ffffff'),
        fg: hexToRgb('#e96ca1'),
        dim: hexToRgb('#8b6b7a'),
        cloud: hexToRgb('#fce7f3'),
        moon: hexToRgb('#f472b6'),
        star: hexToRgb('#f472b6'),
        obs: hexToRgb('#52525b'),
        ground: hexToRgb('#64748b'),
        ptero: '#be185d',
      },
      night: {
        bg: hexToRgb('#241421'),
        fg: hexToRgb('#f9a8d4'),
        dim: hexToRgb('#e2c8d8'),
        cloud: hexToRgb('#3d2238'),
        moon: hexToRgb('#fbcfe8'),
        star: hexToRgb('#f9a8d4'),
        obs: hexToRgb('#d4d4d8'),
        ground: hexToRgb('#a1a1aa'),
        ptero: '#f472b6',
      },
    },
    dark: {
      day: {
        bg: hexToRgb('#1f141e'),
        fg: hexToRgb('#f472b6'),
        dim: hexToRgb('#d9bfd0'),
        cloud: hexToRgb('#3b2438'),
        moon: hexToRgb('#fbcfe8'),
        star: hexToRgb('#f9a8d4'),
        obs: hexToRgb('#cbd5e1'),
        ground: hexToRgb('#94a3b8'),
        ptero: '#f9a8d4',
      },
      night: {
        bg: hexToRgb('#fff5f9'),
        fg: hexToRgb('#db2777'),
        dim: hexToRgb('#8b6b7a'),
        cloud: hexToRgb('#fbcfe8'),
        moon: hexToRgb('#f472b6'),
        star: hexToRgb('#f472b6'),
        obs: hexToRgb('#52525b'),
        ground: hexToRgb('#64748b'),
        ptero: '#be185d',
      },
    },
  },
  batman: {
    light: {
      day: {
        bg: hexToRgb('#000000'),
        fg: hexToRgb('#f5c518'),
        dim: hexToRgb('#94a3b8'),
        cloud: hexToRgb('#1e2430'),
        moon: hexToRgb('#f5c518'),
        star: hexToRgb('#e2e8f0'),
        obs: hexToRgb('#cbd5e1'),
        ground: hexToRgb('#64748b'),
        skyline: '#11151d',
        skylineWin: '#f5c518',
        roadBg: '#374151',
        roadDash: '#e5e7eb',
        roadEdge: '#6b7280',
        accent: '#f5c518',
      },
      night: {
        bg: hexToRgb('#0b0f19'),
        fg: hexToRgb('#facc15'),
        dim: hexToRgb('#cbd5e1'),
        cloud: hexToRgb('#1f2937'),
        moon: hexToRgb('#f5c518'),
        star: hexToRgb('#f8fafc'),
        obs: hexToRgb('#e2e8f0'),
        ground: hexToRgb('#94a3b8'),
        skyline: '#161c2b',
        skylineWin: '#facc15',
        roadBg: '#4b5563',
        roadDash: '#f3f4f6',
        roadEdge: '#9ca3af',
        accent: '#f5c518',
      },
    },
    dark: {
      day: {
        bg: hexToRgb('#000000'),
        fg: hexToRgb('#f5c518'),
        dim: hexToRgb('#94a3b8'),
        cloud: hexToRgb('#1e2430'),
        moon: hexToRgb('#f5c518'),
        star: hexToRgb('#e2e8f0'),
        obs: hexToRgb('#cbd5e1'),
        ground: hexToRgb('#64748b'),
        skyline: '#11151d',
        skylineWin: '#f5c518',
        roadBg: '#374151',
        roadDash: '#e5e7eb',
        roadEdge: '#6b7280',
        accent: '#f5c518',
      },
      night: {
        bg: hexToRgb('#0b0f19'),
        fg: hexToRgb('#facc15'),
        dim: hexToRgb('#cbd5e1'),
        cloud: hexToRgb('#1f2937'),
        moon: hexToRgb('#f5c518'),
        star: hexToRgb('#f8fafc'),
        obs: hexToRgb('#e2e8f0'),
        ground: hexToRgb('#94a3b8'),
        skyline: '#161c2b',
        skylineWin: '#facc15',
        roadBg: '#4b5563',
        roadDash: '#f3f4f6',
        roadEdge: '#9ca3af',
        accent: '#f5c518',
      },
    },
  },
  joker: {
    light: {
      day: {
        bg: hexToRgb('#ffffff'),
        fg: hexToRgb('#b91c1c'),
        dim: hexToRgb('#475569'),
        cloud: hexToRgb('#e2e8f0'),
        moon: hexToRgb('#16a34a'),
        star: hexToRgb('#dc2626'),
        obs: hexToRgb('#334155'),
        ground: hexToRgb('#475569'),
        skyline: '#e2e8f0',
        skylineWin: '#a855f7',
        roadBg: '#475569',
        roadDash: '#f8fafc',
        roadEdge: '#1e293b',
        accent: '#dc2626',
      },
      night: {
        bg: hexToRgb('#1b0f26'),
        fg: hexToRgb('#4ade80'),
        dim: hexToRgb('#cbd5e1'),
        cloud: hexToRgb('#311c45'),
        moon: hexToRgb('#4ade80'),
        star: hexToRgb('#f87171'),
        obs: hexToRgb('#e2e8f0'),
        ground: hexToRgb('#94a3b8'),
        skyline: '#28153b',
        skylineWin: '#4ade80',
        roadBg: '#374151',
        roadDash: '#e2e8f0',
        roadEdge: '#6b7280',
        accent: '#f87171',
      },
    },
    dark: {
      day: {
        bg: hexToRgb('#140d1d'),
        fg: hexToRgb('#4ade80'),
        dim: hexToRgb('#c4b5fd'),
        cloud: hexToRgb('#2a1d3d'),
        moon: hexToRgb('#4ade80'),
        star: hexToRgb('#f87171'),
        obs: hexToRgb('#cbd5e1'),
        ground: hexToRgb('#94a3b8'),
        skyline: '#221633',
        skylineWin: '#4ade80',
        roadBg: '#334155',
        roadDash: '#e2e8f0',
        roadEdge: '#64748b',
        accent: '#f87171',
      },
      night: {
        bg: hexToRgb('#faf5ff'),
        fg: hexToRgb('#b91c1c'),
        dim: hexToRgb('#475569'),
        cloud: hexToRgb('#e9d5ff'),
        moon: hexToRgb('#16a34a'),
        star: hexToRgb('#dc2626'),
        obs: hexToRgb('#334155'),
        ground: hexToRgb('#475569'),
        skyline: '#e9d5ff',
        skylineWin: '#7e22ce',
        roadBg: '#475569',
        roadDash: '#f8fafc',
        roadEdge: '#1e293b',
        accent: '#dc2626',
      },
    },
  },
  naruto: {
    light: {
      day: {
        bg: hexToRgb('#e0f2fe'),
        fg: hexToRgb('#ea580c'),
        dim: hexToRgb('#334155'),
        cloud: hexToRgb('#ffffff'),
        moon: hexToRgb('#f59e0b'),
        star: hexToRgb('#facc15'),
        obs: hexToRgb('#1e293b'),
        ground: hexToRgb('#b45309'),
        skyline: '#cbd5e1',
        skylineWin: '#f97316',
        accent: '#ea580c',
      },
      night: {
        bg: hexToRgb('#0f172a'),
        fg: hexToRgb('#fb923c'),
        dim: hexToRgb('#cbd5e1'),
        cloud: hexToRgb('#1e293b'),
        moon: hexToRgb('#fde047'),
        star: hexToRgb('#f8fafc'),
        obs: hexToRgb('#e2e8f0'),
        ground: hexToRgb('#92400e'),
        skyline: '#1e293b',
        skylineWin: '#f97316',
        accent: '#38bdf8',
      },
    },
    dark: {
      day: {
        bg: hexToRgb('#0c172a'),
        fg: hexToRgb('#fb923c'),
        dim: hexToRgb('#cbd5e1'),
        cloud: hexToRgb('#1e293b'),
        moon: hexToRgb('#fde047'),
        star: hexToRgb('#f8fafc'),
        obs: hexToRgb('#e2e8f0'),
        ground: hexToRgb('#b45309'),
        skyline: '#1e293b',
        skylineWin: '#f97316',
        accent: '#38bdf8',
      },
      night: {
        bg: hexToRgb('#e0f2fe'),
        fg: hexToRgb('#ea580c'),
        dim: hexToRgb('#334155'),
        cloud: hexToRgb('#ffffff'),
        moon: hexToRgb('#f59e0b'),
        star: hexToRgb('#facc15'),
        obs: hexToRgb('#1e293b'),
        ground: hexToRgb('#b45309'),
        skyline: '#cbd5e1',
        skylineWin: '#f97316',
        accent: '#ea580c',
      },
    },
  },
  squidgame: {
    light: {
      day: {
        bg: hexToRgb('#fef3c7'),
        fg: hexToRgb('#e11d64'),
        dim: hexToRgb('#334155'),
        cloud: hexToRgb('#ffffff'),
        moon: hexToRgb('#e11d64'),
        star: hexToRgb('#f59e0b'),
        obs: hexToRgb('#1e293b'),
        ground: hexToRgb('#b45309'),
        skyline: '#bae6fd',
        skylineWin: '#e11d64',
        accent: '#e11d64',
      },
      night: {
        bg: hexToRgb('#111827'),
        fg: hexToRgb('#f43f5e'),
        dim: hexToRgb('#cbd5e1'),
        cloud: hexToRgb('#1f2937'),
        moon: hexToRgb('#f43f5e'),
        star: hexToRgb('#2dd4bf'),
        obs: hexToRgb('#f1f5f9'),
        ground: hexToRgb('#334155'),
        skyline: '#1f2937',
        skylineWin: '#f43f5e',
        accent: '#14b8a6',
      },
    },
    dark: {
      day: {
        bg: hexToRgb('#121826'),
        fg: hexToRgb('#f43f5e'),
        dim: hexToRgb('#cbd5e1'),
        cloud: hexToRgb('#1f2937'),
        moon: hexToRgb('#f43f5e'),
        star: hexToRgb('#2dd4bf'),
        obs: hexToRgb('#f1f5f9'),
        ground: hexToRgb('#475569'),
        skyline: '#1f2937',
        skylineWin: '#f43f5e',
        accent: '#14b8a6',
      },
      night: {
        bg: hexToRgb('#fef3c7'),
        fg: hexToRgb('#e11d64'),
        dim: hexToRgb('#334155'),
        cloud: hexToRgb('#ffffff'),
        moon: hexToRgb('#e11d64'),
        star: hexToRgb('#f59e0b'),
        obs: hexToRgb('#1e293b'),
        ground: hexToRgb('#b45309'),
        skyline: '#bae6fd',
        skylineWin: '#e11d64',
        accent: '#e11d64',
      },
    },
  },
  wednesday: {
    light: {
      day: {
        bg: hexToRgb('#0e0b16'),
        fg: hexToRgb('#e9d5ff'),
        dim: hexToRgb('#a1a1aa'),
        cloud: hexToRgb('#1f1930'),
        moon: hexToRgb('#f1f5f9'),
        star: hexToRgb('#c4b5fd'),
        obs: hexToRgb('#94a3b8'),
        ground: hexToRgb('#475569'),
        skyline: '#1a1428',
        skylineWin: '#a78bfa',
        accent: '#a78bfa',
      },
      night: {
        bg: hexToRgb('#09070f'),
        fg: hexToRgb('#f8fafc'),
        dim: hexToRgb('#cbd5e1'),
        cloud: hexToRgb('#171224'),
        moon: hexToRgb('#e2e8f0'),
        star: hexToRgb('#ddd6fe'),
        obs: hexToRgb('#cbd5e1'),
        ground: hexToRgb('#64748b'),
        skyline: '#151021',
        skylineWin: '#c4b5fd',
        accent: '#c4b5fd',
      },
    },
    dark: {
      day: {
        bg: hexToRgb('#0e0b16'),
        fg: hexToRgb('#e9d5ff'),
        dim: hexToRgb('#a1a1aa'),
        cloud: hexToRgb('#1f1930'),
        moon: hexToRgb('#f1f5f9'),
        star: hexToRgb('#c4b5fd'),
        obs: hexToRgb('#94a3b8'),
        ground: hexToRgb('#475569'),
        skyline: '#1a1428',
        skylineWin: '#a78bfa',
        accent: '#a78bfa',
      },
      night: {
        bg: hexToRgb('#09070f'),
        fg: hexToRgb('#f8fafc'),
        dim: hexToRgb('#cbd5e1'),
        cloud: hexToRgb('#171224'),
        moon: hexToRgb('#e2e8f0'),
        star: hexToRgb('#ddd6fe'),
        obs: hexToRgb('#cbd5e1'),
        ground: hexToRgb('#64748b'),
        skyline: '#151021',
        skylineWin: '#c4b5fd',
        accent: '#c4b5fd',
      },
    },
  },
  godzilla: {
    light: {
      day: {
        bg: hexToRgb('#111820'),
        fg: hexToRgb('#22d3ee'),
        dim: hexToRgb('#94a3b8'),
        cloud: hexToRgb('#1f2937'),
        moon: hexToRgb('#f97316'),
        star: hexToRgb('#fde68a'),
        obs: hexToRgb('#cbd5e1'),
        ground: hexToRgb('#475569'),
        skyline: '#18181b',
        skylineWin: '#f59e0b',
        roadBg: '#27272a',
        roadDash: '#a1a1aa',
        roadEdge: '#52525b',
        accent: '#22d3ee',
      },
      night: {
        bg: hexToRgb('#090d14'),
        fg: hexToRgb('#67e8f9'),
        dim: hexToRgb('#cbd5e1'),
        cloud: hexToRgb('#1e293b'),
        moon: hexToRgb('#ef4444'),
        star: hexToRgb('#fca5a5'),
        obs: hexToRgb('#e2e8f0'),
        ground: hexToRgb('#64748b'),
        skyline: '#111827',
        skylineWin: '#f97316',
        roadBg: '#1f2937',
        roadDash: '#cbd5e1',
        roadEdge: '#475569',
        accent: '#22d3ee',
      },
    },
    dark: {
      day: {
        bg: hexToRgb('#111820'),
        fg: hexToRgb('#22d3ee'),
        dim: hexToRgb('#94a3b8'),
        cloud: hexToRgb('#1f2937'),
        moon: hexToRgb('#f97316'),
        star: hexToRgb('#fde68a'),
        obs: hexToRgb('#cbd5e1'),
        ground: hexToRgb('#475569'),
        skyline: '#18181b',
        skylineWin: '#f59e0b',
        roadBg: '#27272a',
        roadDash: '#a1a1aa',
        roadEdge: '#52525b',
        accent: '#22d3ee',
      },
      night: {
        bg: hexToRgb('#090d14'),
        fg: hexToRgb('#67e8f9'),
        dim: hexToRgb('#cbd5e1'),
        cloud: hexToRgb('#1e293b'),
        moon: hexToRgb('#ef4444'),
        star: hexToRgb('#fca5a5'),
        obs: hexToRgb('#e2e8f0'),
        ground: hexToRgb('#64748b'),
        skyline: '#111827',
        skylineWin: '#f97316',
        roadBg: '#1f2937',
        roadDash: '#cbd5e1',
        roadEdge: '#475569',
        accent: '#22d3ee',
      },
    },
  },
  halloween: {
    light: {
      day: {
        bg: hexToRgb('#2d1f42'),
        fg: hexToRgb('#fb923c'),
        dim: hexToRgb('#d8b4fe'),
        cloud: hexToRgb('#43305e'),
        moon: hexToRgb('#fdba74'),
        star: hexToRgb('#fde047'),
        obs: hexToRgb('#f97316'),
        ground: hexToRgb('#4c1d95'),
        skyline: '#1b112a',
        skylineWin: '#f97316',
        accent: '#f97316',
      },
      night: {
        bg: hexToRgb('#191026'),
        fg: hexToRgb('#f97316'),
        dim: hexToRgb('#e9d5ff'),
        cloud: hexToRgb('#2c1d42'),
        moon: hexToRgb('#f97316'),
        star: hexToRgb('#fef08a'),
        obs: hexToRgb('#fb923c'),
        ground: hexToRgb('#6d28d9'),
        skyline: '#120a1c',
        skylineWin: '#fb923c',
        accent: '#facc15',
      },
    },
    dark: {
      day: {
        bg: hexToRgb('#2d1f42'),
        fg: hexToRgb('#fb923c'),
        dim: hexToRgb('#d8b4fe'),
        cloud: hexToRgb('#43305e'),
        moon: hexToRgb('#fdba74'),
        star: hexToRgb('#fde047'),
        obs: hexToRgb('#f97316'),
        ground: hexToRgb('#4c1d95'),
        skyline: '#1b112a',
        skylineWin: '#f97316',
        accent: '#f97316',
      },
      night: {
        bg: hexToRgb('#191026'),
        fg: hexToRgb('#f97316'),
        dim: hexToRgb('#e9d5ff'),
        cloud: hexToRgb('#2c1d42'),
        moon: hexToRgb('#f97316'),
        star: hexToRgb('#fef08a'),
        obs: hexToRgb('#fb923c'),
        ground: hexToRgb('#6d28d9'),
        skyline: '#120a1c',
        skylineWin: '#fb923c',
        accent: '#facc15',
      },
    },
  },
  santa: {
    light: {
      day: {
        bg: hexToRgb('#0b2948'),
        fg: hexToRgb('#f8fafc'),
        dim: hexToRgb('#bae6fd'),
        cloud: hexToRgb('#1e3a5f'),
        moon: hexToRgb('#fef08a'),
        star: hexToRgb('#e0f2fe'),
        obs: hexToRgb('#f8fafc'),
        ground: hexToRgb('#e2e8f0'),
        skyline: '#12385c',
        skylineWin: '#facc15',
        accent: '#ef4444',
      },
      night: {
        bg: hexToRgb('#071b30'),
        fg: hexToRgb('#fde68a'),
        dim: hexToRgb('#e0f2fe'),
        cloud: hexToRgb('#13304f'),
        moon: hexToRgb('#fef9c3'),
        star: hexToRgb('#f8fafc'),
        obs: hexToRgb('#f8fafc'),
        ground: hexToRgb('#cbd5e1'),
        skyline: '#0c2640',
        skylineWin: '#facc15',
        accent: '#ef4444',
      },
    },
    dark: {
      day: {
        bg: hexToRgb('#0b2948'),
        fg: hexToRgb('#f8fafc'),
        dim: hexToRgb('#bae6fd'),
        cloud: hexToRgb('#1e3a5f'),
        moon: hexToRgb('#fef08a'),
        star: hexToRgb('#e0f2fe'),
        obs: hexToRgb('#f8fafc'),
        ground: hexToRgb('#e2e8f0'),
        skyline: '#12385c',
        skylineWin: '#facc15',
        accent: '#ef4444',
      },
      night: {
        bg: hexToRgb('#071b30'),
        fg: hexToRgb('#fde68a'),
        dim: hexToRgb('#e0f2fe'),
        cloud: hexToRgb('#13304f'),
        moon: hexToRgb('#fef9c3'),
        star: hexToRgb('#f8fafc'),
        obs: hexToRgb('#f8fafc'),
        ground: hexToRgb('#cbd5e1'),
        skyline: '#0c2640',
        skylineWin: '#facc15',
        accent: '#ef4444',
      },
    },
  },
  mario: {
    light: {
      day: {
        bg: hexToRgb('#5c94fc'),
        fg: hexToRgb('#ffffff'),
        dim: hexToRgb('#eff6ff'),
        cloud: hexToRgb('#ffffff'),
        moon: hexToRgb('#facc15'),
        star: hexToRgb('#fef08a'),
        obs: hexToRgb('#16a34a'),
        ground: hexToRgb('#b45309'),
        skyline: '#22c55e',
        skylineWin: '#facc15',
        accent: '#facc15',
      },
      night: {
        bg: hexToRgb('#0c1445'),
        fg: hexToRgb('#fde047'),
        dim: hexToRgb('#bfdbfe'),
        cloud: hexToRgb('#1e2b6b'),
        moon: hexToRgb('#facc15'),
        star: hexToRgb('#fef08a'),
        obs: hexToRgb('#22c55e'),
        ground: hexToRgb('#92400e'),
        skyline: '#15803d',
        skylineWin: '#fde047',
        accent: '#facc15',
      },
    },
    dark: {
      day: {
        bg: hexToRgb('#0c1445'),
        fg: hexToRgb('#fde047'),
        dim: hexToRgb('#bfdbfe'),
        cloud: hexToRgb('#1e2b6b'),
        moon: hexToRgb('#facc15'),
        star: hexToRgb('#fef08a'),
        obs: hexToRgb('#22c55e'),
        ground: hexToRgb('#92400e'),
        skyline: '#15803d',
        skylineWin: '#fde047',
        accent: '#facc15',
      },
      night: {
        bg: hexToRgb('#5c94fc'),
        fg: hexToRgb('#ffffff'),
        dim: hexToRgb('#eff6ff'),
        cloud: hexToRgb('#ffffff'),
        moon: hexToRgb('#facc15'),
        star: hexToRgb('#fef08a'),
        obs: hexToRgb('#16a34a'),
        ground: hexToRgb('#b45309'),
        skyline: '#22c55e',
        skylineWin: '#facc15',
        accent: '#facc15',
      },
    },
  },
};

function boxesIntersect(a, b) {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  );
}

function formatScore(num) {
  return String(Math.max(0, Math.floor(num))).padStart(5, '0');
}

export class DinoGame {
  constructor(canvas, audio, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.audio = audio;
    this.onStateChange = options.onStateChange || (() => {});
    this.onScoreMilestone = options.onScoreMilestone || (() => {});

    this.theme = options.initialTheme === 'dark' ? 'dark' : 'light';
    this.variant = VARIANTS.includes(options.initialVariant)
      ? options.initialVariant
      : 'classic';
    if (this.audio && typeof this.audio.setVariant === 'function') {
      this.audio.setVariant(this.variant);
    }
    this.startPrompt = options.startPrompt || 'PRESS SPACE OR TAP TO START';
    this.dpr = 1;
    this.scaleX = 1;
    this.scaleY = 1;
    this.offsetX = 0;
    this.offsetY = 0;
    this.isMobileViewport = false;
    this.isPortraitFullscreen = false;
    this.viewOriginX = 0;
    this.viewWidth = GAME_WIDTH;
    this.viewTopY = 0;
    this.viewHeight = GAME_HEIGHT;
    this._lastFsBg = null;
    this._lastFsFg = null;

    this.state = 'idle';
    this.rafId = null;
    this.lastTimestamp = 0;
    this.paused = false;
    this._needsRender = true;

    this.distanceRan = 0;
    this.score = 0;
    this.highScore = this._loadHighScore();
    this.lastAchievement = 0;
    this.achievementTimer = 0;
    this.speed = CONFIG.SPEED;
    this.runningTimeMs = 0;
    this.gameOverTime = 0;

    this.inverted = false;
    this.invertProgress = 0;
    this.nextInvertScore = CONFIG.INVERT_DISTANCE;
    this.moonPhase = 0;
    this.moonX = GAME_WIDTH - 68;
    this.starTwinkleTimer = 0;

    this.dino = {
      x: CONFIG.DINO_X,
      y: CONFIG.GROUND_FEET_Y - CONFIG.DINO_RUN_HEIGHT,
      vy: 0,
      jumping: false,
      ducking: false,
      jumpHeld: false,
      speedDrop: false,
      animFrame: 0,
      animTimer: 0,
      blinking: false,
      blinkTimer: this._nextBlinkDelay(),
    };

    this.groundOffset = 0;
    this.skylineOffset = 0;
    this.groundBumps = this._createGroundBumps();
    this.obstacles = [];
    this.obstacleHistory = [];
    this.clouds = this._createInitialClouds();
    this.stars = this._createStars();
    this.particles = this._createParticles();
    this.trailParticles = [];

    this._resizeObserver = null;
    this._bindResize();
    this.resize();
    this._startLoop();
  }

  _hiStorageKey() {
    return this.variant === 'classic'
      ? 'dino_highscore'
      : `dino_highscore_${this.variant}`;
  }

  _loadHighScore() {
    try {
      const val = parseInt(localStorage.getItem(this._hiStorageKey()) || '0', 10);
      return Number.isFinite(val) && val > 0 ? val : 0;
    } catch {
      return 0;
    }
  }

  _saveHighScore() {
    try {
      localStorage.setItem(this._hiStorageKey(), String(Math.floor(this.highScore)));
    } catch {
      // Ignore storage errors
    }
  }

  _nextBlinkDelay() {
    return 1800 + Math.random() * 3200;
  }

  _createGroundBumps() {
    const bumps = [];
    const widths = [18, 8, 24, 6, 14, 30, 10, 4, 22, 12];
    let x = 20;
    let i = 0;
    while (x < 1200) {
      bumps.push({
        x,
        w: widths[i % widths.length],
        yOff: i % 3 === 0 ? -3 : i % 3 === 1 ? 3 : 5,
        kind: i % 4 === 0 ? 'mound' : 'pebble',
      });
      x += 38 + ((i * 29) % 55);
      i++;
    }
    return bumps;
  }

  _createInitialClouds() {
    return [
      { x: 165, y: 34, speedFactor: 0.2 },
      { x: 400, y: 50, speedFactor: 0.16 },
      { x: 548, y: 28, speedFactor: 0.22 },
    ];
  }

  _createStars() {
    return [
      { x: 118, y: 28, frame: 1 },
      { x: 256, y: 46, frame: 0 },
      { x: 392, y: 24, frame: 2 },
      { x: 478, y: 42, frame: 1 },
      { x: 64, y: 52, frame: 0 },
    ];
  }

  _createParticles() {
    const v = this.variant;
    const count =
      v === 'wednesday' ? 28 :
      v === 'santa' ? 26 :
      v === 'godzilla' ? 16 :
      v === 'halloween' ? 16 :
      v === 'naruto' ? 10 :
      0;
    const out = [];
    for (let i = 0; i < count; i++) {
      out.push(this._makeParticle(Math.random() * GAME_WIDTH, Math.random() * 128));
    }
    return out;
  }

  _makeParticle(x, y) {
    const v = this.variant;
    if (v === 'wednesday') {
      return { x, y, vx: -1.2, vy: 4.5 + Math.random() * 2, size: 1, alpha: 0.25 + Math.random() * 0.25, color: '#94a3b8' };
    }
    if (v === 'santa') {
      return { x, y, vx: -0.6 - Math.random() * 0.6, vy: 0.7 + Math.random() * 0.9, size: Math.random() < 0.5 ? 2 : 3, alpha: 0.55 + Math.random() * 0.35, color: '#f8fafc' };
    }
    if (v === 'godzilla') {
      const colors = ['#f97316', '#facc15', '#22d3ee'];
      return { x, y, vx: -0.9 - Math.random() * 0.8, vy: -0.6 - Math.random() * 0.9, size: 2, alpha: 0.5 + Math.random() * 0.4, color: colors[Math.floor(Math.random() * colors.length)] };
    }
    if (v === 'halloween') {
      const colors = ['#facc15', '#fb923c', '#c4b5fd'];
      return { x, y, vx: -0.4 - Math.random() * 0.4, vy: -0.2 + Math.random() * 0.4, size: Math.random() < 0.5 ? 2 : 3, alpha: 0.45 + Math.random() * 0.4, color: colors[Math.floor(Math.random() * colors.length)] };
    }
    const leafColors = ['#22c55e', '#f97316', '#fda4af'];
    return { x, y, vx: -1.4 - Math.random() * 1.1, vy: 0.5 + Math.random() * 0.6, size: 2, alpha: 0.7 + Math.random() * 0.25, color: leafColors[Math.floor(Math.random() * leafColors.length)] };
  }

  _updateParticles(dtFrames) {
    if (this.particles.length) {
      for (const p of this.particles) {
        p.x += (p.vx - (this.state === 'playing' ? this.speed * 0.12 : 0)) * dtFrames;
        p.y += p.vy * dtFrames;
        if (p.x < -12) p.x = GAME_WIDTH + 8;
        if (p.y > CONFIG.GROUND_LINE_Y + 2) {
          p.y = this.viewTopY - 6;
          p.x = Math.random() * (GAME_WIDTH + 40);
        } else if (p.y < this.viewTopY - 12) {
          p.y = CONFIG.GROUND_LINE_Y;
          p.x = Math.random() * (GAME_WIDTH + 40);
        }
      }
      if (this.state === 'idle') this._needsRender = true;
    }
    // Dynamic foot/chakra trail puffs while playing!
    if (this.state === 'playing' && !this.dino.jumping && Math.random() < 0.35 * dtFrames) {
      const puffColor =
        this.variant === 'naruto' ? '#fb923c' :
        this.variant === 'godzilla' ? '#22d3ee' :
        this.variant === 'santa' ? '#f8fafc' :
        this.variant === 'halloween' ? '#c4b5fd' :
        null;
      if (puffColor) {
        this.trailParticles.push({
          x: this.dino.x + 8,
          y: CONFIG.GROUND_LINE_Y - 4 - Math.random() * 8,
          vx: -this.speed * 0.45,
          vy: -0.25 - Math.random() * 0.4,
          size: this.variant === 'naruto' ? 3 : 2,
          alpha: 0.75,
          color: puffColor,
        });
        if (this.trailParticles.length > 18) this.trailParticles.shift();
      }
    }
    for (const tp of this.trailParticles) {
      tp.x += tp.vx * dtFrames;
      tp.y += tp.vy * dtFrames;
      tp.alpha -= 0.045 * dtFrames;
    }
    this.trailParticles = this.trailParticles.filter((tp) => tp.alpha > 0.05);
  }

  _bindResize() {
    if (typeof ResizeObserver !== 'undefined') {
      this._resizeObserver = new ResizeObserver(() => this.resize());
      this._resizeObserver.observe(this.canvas);
    } else {
      window.addEventListener('resize', () => this.resize(), { passive: true });
    }
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    this.dpr = dpr;
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);
    if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
      this.canvas.width = targetW;
      this.canvas.height = targetH;
    }
    const isFullscreen = Boolean(
      document.fullscreenElement || document.webkitFullscreenElement
    );
    const isPortraitFullscreen = isFullscreen && window.innerWidth <= 768;
    const isMobile = !isFullscreen && window.innerWidth <= 768;
    this.isPortraitFullscreen = isPortraitFullscreen;
    this.isMobileViewport = isMobile || isPortraitFullscreen;

    if (isPortraitFullscreen) {
      // Portrait-only mobile fullscreen: fill 100% of width edge-to-edge,
      // place the ground line ~62% down the viewport, and choose a camera
      // width that keeps the dino big & crisp with fair obstacle lookahead.
      const desiredViewWidth = Math.round(
        Math.min(GAME_WIDTH, Math.max(360, rect.width * 0.92))
      );
      const uniformScale = Math.min(
        targetW / desiredViewWidth,
        targetH / (GAME_HEIGHT + 20)
      );
      const viewWidth = targetW / uniformScale;
      const viewHeight = targetH / uniformScale;
      const clampedViewW = Math.min(GAME_WIDTH, viewWidth);
      const viewOriginX =
        clampedViewW < GAME_WIDTH
          ? Math.min(24, Math.max(0, GAME_WIDTH - clampedViewW))
          : 0;

      const groundScreenY = targetH * 0.62;
      const rawOffsetY = Math.round(
        groundScreenY - CONFIG.GROUND_LINE_Y * uniformScale
      );
      const minOffsetY = Math.round(12 * dpr);
      const maxOffsetY = Math.round(targetH - GAME_HEIGHT * uniformScale);
      const offsetY = Math.max(
        Math.min(rawOffsetY, maxOffsetY),
        Math.min(minOffsetY, maxOffsetY)
      );
      const offsetX =
        viewWidth <= GAME_WIDTH + 0.5
          ? Math.round(-viewOriginX * uniformScale)
          : Math.round((targetW - GAME_WIDTH * uniformScale) / 2);

      this.scaleX = uniformScale;
      this.scaleY = uniformScale;
      this.offsetX = offsetX;
      this.offsetY = offsetY;
      this.viewOriginX = viewOriginX;
      this.viewWidth = clampedViewW;
      this.viewTopY = -offsetY / uniformScale;
      this.viewHeight = viewHeight;
    } else if (isMobile) {
      // On mobile viewports, show fewer horizontal world units so the Dino,
      // obstacles, and score render at a crisp, playable physical size, with
      // the ground anchored near the bottom and extra sky headroom for jumps.
      const desiredViewWidth = Math.round(
        Math.min(GAME_WIDTH, Math.max(330, rect.width / 1.08))
      );
      const uniformScale = Math.min(targetW / desiredViewWidth, targetH / GAME_HEIGHT);
      const viewWidth = targetW / uniformScale;
      const viewHeight = targetH / uniformScale;

      this.scaleX = uniformScale;
      this.scaleY = uniformScale;

      if (viewWidth <= GAME_WIDTH + 0.5) {
        const clampedViewW = Math.min(GAME_WIDTH, viewWidth);
        const viewOriginX =
          clampedViewW < GAME_WIDTH ? Math.min(12, Math.max(0, GAME_WIDTH - clampedViewW)) : 0;
        const viewTopY = Math.min(0, GAME_HEIGHT - viewHeight);

        this.offsetX = Math.round(-viewOriginX * uniformScale);
        this.offsetY = Math.round(targetH - GAME_HEIGHT * uniformScale);
        this.viewOriginX = viewOriginX;
        this.viewWidth = clampedViewW;
        this.viewTopY = viewTopY;
        this.viewHeight = viewHeight;
      } else {
        this.offsetX = Math.round((targetW - GAME_WIDTH * uniformScale) / 2);
        this.offsetY = Math.round((targetH - GAME_HEIGHT * uniformScale) / 2);
        this.viewOriginX = 0;
        this.viewWidth = GAME_WIDTH;
        this.viewTopY = 0;
        this.viewHeight = GAME_HEIGHT;
      }
    } else {
      const uniformScale = Math.min(targetW / GAME_WIDTH, targetH / GAME_HEIGHT);
      this.scaleX = uniformScale;
      this.scaleY = uniformScale;
      this.offsetX = (targetW - GAME_WIDTH * uniformScale) / 2;
      this.offsetY = (targetH - GAME_HEIGHT * uniformScale) / 2;
      this.viewOriginX = 0;
      this.viewWidth = GAME_WIDTH;
      this.viewTopY = 0;
      this.viewHeight = GAME_HEIGHT;
    }
    this.ctx.imageSmoothingEnabled = false;
    this.render();
  }

  setVariant(variant) {
    if (VARIANTS.includes(variant)) {
      this.variant = variant;
      if (this.audio && typeof this.audio.setVariant === 'function') {
        this.audio.setVariant(this.variant);
      }
      this.highScore = this._loadHighScore();
      this.particles = this._createParticles();
      this.trailParticles = [];
      this._needsRender = true;
      this.render();
    }
    return this.variant;
  }

  getVariant() {
    return this.variant;
  }

  setStartPrompt(text) {
    if (typeof text === 'string' && text.trim()) {
      this.startPrompt = text.trim();
      this._needsRender = true;
      this.render();
    }
  }

  setTheme(theme) {
    this.theme = theme === 'dark' ? 'dark' : 'light';
    this._needsRender = true;
    this.render();
  }

  setPaused(paused) {
    this.paused = Boolean(paused);
    if (!this.paused) {
      this.lastTimestamp = performance.now();
    }
  }

  handleJumpStart() {
    this.audio.unlock();
    if (this.state === 'idle') {
      this.startRun();
      this._triggerJump();
      return;
    }
    if (this.state === 'gameover') {
      if (this.canRestart()) this.restart();
      return;
    }
    this.dino.jumpHeld = true;
    this._triggerJump();
  }

  handleJumpEnd() {
    this.dino.jumpHeld = false;
    if (this.dino.jumping && this.dino.vy < CONFIG.JUMP_CUT_VELOCITY) {
      this.dino.vy = CONFIG.JUMP_CUT_VELOCITY;
    }
  }

  handleDuck(active) {
    if (this.state !== 'playing') {
      this.dino.ducking = false;
      this.dino.speedDrop = false;
      return;
    }
    if (active) {
      if (this.dino.jumping) {
        this.dino.speedDrop = true;
      } else {
        this.dino.ducking = true;
        this.dino.y = CONFIG.GROUND_FEET_Y - CONFIG.DINO_DUCK_HEIGHT;
      }
    } else {
      this.dino.ducking = false;
      this.dino.speedDrop = false;
      if (!this.dino.jumping) {
        this.dino.y = CONFIG.GROUND_FEET_Y - CONFIG.DINO_RUN_HEIGHT;
      }
    }
  }

  handleCanvasPointerDown() {
    if (this.state === 'gameover') {
      if (this.canRestart()) this.restart();
      return;
    }
    this.handleJumpStart();
  }

  canRestart() {
    return (
      this.state === 'gameover' &&
      performance.now() - this.gameOverTime >= CONFIG.GAMEOVER_CLEAR_TIME
    );
  }

  startRun() {
    this.state = 'playing';
    this.runningTimeMs = 0;
    this.distanceRan = 0;
    this.score = 0;
    this.lastAchievement = 0;
    this.achievementTimer = 0;
    this.speed = CONFIG.SPEED;
    this.inverted = false;
    this.invertProgress = 0;
    this.nextInvertScore = CONFIG.INVERT_DISTANCE;
    this.obstacles = [];
    this.obstacleHistory = [];
    this.dino.ducking = false;
    this.dino.speedDrop = false;
    this.dino.blinking = false;
    this._needsRender = true;
    this.onStateChange('playing', { score: 0, highScore: this.highScore });
  }

  restart() {
    this.dino.x = CONFIG.DINO_X;
    this.dino.y = CONFIG.GROUND_FEET_Y - CONFIG.DINO_RUN_HEIGHT;
    this.dino.vy = 0;
    this.dino.jumping = false;
    this.dino.ducking = false;
    this.dino.jumpHeld = false;
    this.dino.speedDrop = false;
    this.dino.animFrame = 0;
    this.dino.animTimer = 0;
    this.startRun();
  }

  _triggerJump() {
    if (!this.dino.jumping) {
      this.dino.jumping = true;
      this.dino.ducking = false;
      this.dino.speedDrop = false;
      this.dino.y = CONFIG.GROUND_FEET_Y - CONFIG.DINO_RUN_HEIGHT;
      this.dino.vy = CONFIG.INITIAL_JUMP_VELOCITY;
      this.audio.playJump(this.variant);
    }
  }

  _startLoop() {
    this.lastTimestamp = performance.now();
    const tick = (now) => {
      this.rafId = requestAnimationFrame(tick);
      if (this.paused) {
        this.lastTimestamp = now;
        return;
      }
      const rawDt = now - this.lastTimestamp;
      this.lastTimestamp = now;
      const dtMs = Math.min(Math.max(rawDt, 0), CONFIG.MAX_DELTA_MS);
      const dtFrames = dtMs / CONFIG.FRAME_MS;

      const steps = Math.max(1, Math.ceil(dtFrames));
      const stepMs = dtMs / steps;
      const stepFrames = dtFrames / steps;
      const prevState = this.state;
      for (let i = 0; i < steps; i++) {
        this.update(stepMs, stepFrames);
        if (this.state === 'gameover') break;
      }
      if (this.state === 'playing' || prevState !== this.state || this._needsRender) {
        this._needsRender = false;
        this.render();
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  update(dtMs, dtFrames) {
    if (this.state === 'gameover') return;

    this.starTwinkleTimer += dtMs;
    if (this.starTwinkleTimer >= 420) {
      this.starTwinkleTimer = 0;
      for (const s of this.stars) {
        s.frame = (s.frame + 1) % 3;
      }
      if (this.state === 'idle' && (this.theme === 'dark' || ALWAYS_NIGHT_VARIANTS.has(this.variant))) {
        this._needsRender = true;
      }
    }

    this._updateParticles(dtFrames);

    if (this.state === 'idle') {
      this._updateIdleBlink(dtMs);
      return;
    }

    this.runningTimeMs += dtMs;

    if (this.speed < CONFIG.MAX_SPEED) {
      this.speed = Math.min(
        CONFIG.MAX_SPEED,
        this.speed + CONFIG.ACCELERATION * dtFrames
      );
    }

    const movePx = this.speed * dtFrames;
    this.groundOffset = (this.groundOffset + movePx) % 1200;
    this.skylineOffset += movePx * 0.14;
    this.distanceRan += movePx;

    const newScore = Math.floor(this.distanceRan * CONFIG.DISTANCE_COEFFICIENT);
    if (newScore > this.score) {
      this.score = newScore;
      if (
        this.score > 0 &&
        this.score >= this.lastAchievement + CONFIG.ACHIEVEMENT_INTERVAL
      ) {
        this.lastAchievement =
          Math.floor(this.score / CONFIG.ACHIEVEMENT_INTERVAL) *
          CONFIG.ACHIEVEMENT_INTERVAL;
        this.achievementTimer = 1600;
        this.audio.playScore(this.variant);
        this.onScoreMilestone(this.lastAchievement);
      }

      if (this.score >= this.nextInvertScore) {
        this.inverted = !this.inverted;
        this.nextInvertScore += CONFIG.INVERT_DISTANCE;
        if (this.inverted) {
          this.moonPhase = (this.moonPhase + 1) % 7;
        }
      }
    }

    if (this.achievementTimer > 0) {
      this.achievementTimer = Math.max(0, this.achievementTimer - dtMs);
    }

    const targetInvert = this.inverted ? 1 : 0;
    if (this.invertProgress !== targetInvert) {
      const step = dtMs / 450;
      if (this.invertProgress < targetInvert) {
        this.invertProgress = Math.min(1, this.invertProgress + step);
      } else {
        this.invertProgress = Math.max(0, this.invertProgress - step);
      }
    }

    this._updateClouds(dtFrames);

    const showNightSky =
      this.invertProgress > 0.05 ||
      this.theme === 'dark' ||
      ALWAYS_NIGHT_VARIANTS.has(this.variant);
    if (showNightSky) {
      this.moonX -= 0.04 * dtFrames;
      if (this.moonX < -20) this.moonX = GAME_WIDTH + 20;
      for (const s of this.stars) {
        s.x -= 0.06 * dtFrames;
        if (s.x < -10) s.x = GAME_WIDTH + 10;
      }
    }

    this._updateDino(dtMs, dtFrames);

    if (this.runningTimeMs >= CONFIG.CLEAR_TIME) {
      this._updateObstacles(dtMs, dtFrames);
    }

    if (this._checkCollisions()) {
      this._triggerGameOver();
    }
  }

  _updateIdleBlink(dtMs) {
    this.dino.blinkTimer -= dtMs;
    if (this.dino.blinkTimer <= 0) {
      if (this.dino.blinking) {
        this.dino.blinking = false;
        this.dino.blinkTimer = this._nextBlinkDelay();
      } else {
        this.dino.blinking = true;
        this.dino.blinkTimer = 150;
      }
      this._needsRender = true;
    }
  }

  _updateDino(dtMs, dtFrames) {
    const d = this.dino;
    if (d.jumping) {
      const grav = d.speedDrop
        ? CONFIG.GRAVITY * CONFIG.DROP_GRAVITY_MULT
        : CONFIG.GRAVITY;
      d.vy += grav * dtFrames;
      d.y += d.vy * dtFrames;

      const groundTop = CONFIG.GROUND_FEET_Y - CONFIG.DINO_RUN_HEIGHT;
      if (d.y >= groundTop) {
        d.y = groundTop;
        d.vy = 0;
        d.jumping = false;
        if (d.speedDrop) {
          d.speedDrop = false;
          d.ducking = true;
          d.y = CONFIG.GROUND_FEET_Y - CONFIG.DINO_DUCK_HEIGHT;
        }
      }
    } else {
      const frameInterval = d.ducking ? 120 : Math.max(60, 115 - this.speed * 4);
      d.animTimer += dtMs;
      if (d.animTimer >= frameInterval) {
        d.animTimer -= frameInterval;
        d.animFrame = (d.animFrame + 1) % 2;
      }
    }
  }

  _updateClouds(dtFrames) {
    for (const c of this.clouds) {
      c.x -= this.speed * c.speedFactor * dtFrames;
    }
    this.clouds = this.clouds.filter((c) => c.x > -60);
    if (this.clouds.length < CONFIG.MAX_CLOUDS) {
      const last = this.clouds[this.clouds.length - 1];
      if (!last || GAME_WIDTH - last.x > 90 + Math.random() * 140) {
        if (Math.random() < CONFIG.CLOUD_FREQUENCY * 0.08 * dtFrames) {
          this.clouds.push({
            x: GAME_WIDTH + 10,
            y: Math.round(20 + Math.random() * 48),
            speedFactor: 0.14 + Math.random() * 0.1,
          });
        }
      }
    }
  }

  _updateObstacles(dtMs, dtFrames) {
    for (const obs of this.obstacles) {
      const spd = obs.type === 'PTERODACTYL'
        ? this.speed + obs.speedOffset
        : this.speed;
      obs.x -= spd * dtFrames;

      if (obs.type === 'PTERODACTYL') {
        obs.animTimer += dtMs;
        if (obs.animTimer >= 165) {
          obs.animTimer -= 165;
          obs.animFrame = (obs.animFrame + 1) % 2;
        }
      }
    }

    this.obstacles = this.obstacles.filter((obs) => obs.x + obs.width > -20);

    if (this.obstacles.length === 0) {
      this._spawnObstacle();
    } else {
      const last = this.obstacles[this.obstacles.length - 1];
      const distFromRight = GAME_WIDTH - (last.x + last.width);
      if (distFromRight >= last.gap) {
        this._spawnObstacle();
      }
    }
  }

  _spawnObstacle() {
    const allTypes = Object.values(OBSTACLE_TYPES);
    const eligible = allTypes.filter((cfg) => {
      if (this.speed < cfg.minSpeed) return false;
      if (this._wouldDuplicate(cfg.type)) return false;
      return true;
    });

    const pool = eligible.length > 0 ? eligible : [OBSTACLE_TYPES.CACTUS_SMALL];
    const cfg = pool[Math.floor(Math.random() * pool.length)];

    let count = 1;
    let width = cfg.unitWidth;
    let y = CONFIG.GROUND_FEET_Y - cfg.height;
    let speedOffset = 0;

    if (cfg.type !== 'PTERODACTYL') {
      if (this.speed >= cfg.multipleSpeed) {
        const maxCount =
          HERO_VARIANTS.has(this.variant) || this.variant === 'godzilla'
            ? 2
            : this.speed >= cfg.multipleSpeed + 2.5
              ? 3
              : 2;
        count = 1 + Math.floor(Math.random() * maxCount);
      }
      width = count * cfg.unitWidth;
    } else {
      const yOff = cfg.yOffsets[Math.floor(Math.random() * cfg.yOffsets.length)];
      y = CONFIG.GROUND_FEET_Y - yOff;
      speedOffset = (Math.random() - 0.35) * 1.4;
    }

    const minGap = Math.round(
      Math.max(
        width * 0.5 + this.speed * 23,
        cfg.minGap * CONFIG.GAP_COEFFICIENT + this.speed * 15
      )
    );
    const maxGap = Math.round(minGap * 1.65);
    const gap = Math.round(minGap + Math.random() * (maxGap - minGap));

    this.obstacles.push({
      type: cfg.type,
      sprite: cfg.sprite,
      visual: Math.random() < 0.5 ? 'bomb' : 'barrel',
      x: GAME_WIDTH + 10,
      y,
      width,
      height: cfg.height,
      unitWidth: cfg.unitWidth,
      count,
      gap,
      speedOffset,
      animFrame: 0,
      animTimer: 0,
    });

    this.obstacleHistory.unshift(cfg.type);
    if (this.obstacleHistory.length > CONFIG.MAX_OBSTACLE_DUPLICATION) {
      this.obstacleHistory.length = CONFIG.MAX_OBSTACLE_DUPLICATION;
    }
  }

  _wouldDuplicate(type) {
    if (this.obstacleHistory.length < CONFIG.MAX_OBSTACLE_DUPLICATION) {
      return false;
    }
    return this.obstacleHistory.every((prev) => prev === type);
  }

  _getDinoBoxes() {
    const isHero = HERO_VARIANTS.has(this.variant);
    const isDuck = this.dino.ducking && !this.dino.jumping;
    const template =
      this.variant === 'mario'
        ? isDuck
          ? MARIO_HITBOX_DUCK
          : MARIO_HITBOX_RUN
        : isHero
          ? isDuck
            ? HERO_HITBOX_DUCK
            : HERO_HITBOX_RUN
          : isDuck
            ? DINO_HITBOX_DUCK
            : DINO_HITBOX_RUN;
    return template.map((b) => ({
      x: this.dino.x + b.x,
      y: this.dino.y + b.y,
      w: b.w,
      h: b.h,
    }));
  }

  _getObstacleBoxes(obs) {
    if (obs.type === 'PTERODACTYL') {
      const template = obs.animFrame === 0 ? PTERO_HITBOX_UP : PTERO_HITBOX_DOWN;
      return template.map((b) => ({
        x: obs.x + b.x,
        y: obs.y + b.y,
        w: b.w,
        h: b.h,
      }));
    }

    const cfg = OBSTACLE_TYPES[obs.type];
    const boxes = [];
    for (let i = 0; i < obs.count; i++) {
      const ox = obs.x + i * obs.unitWidth;
      for (const b of cfg.unitBoxes) {
        boxes.push({
          x: ox + b.x,
          y: obs.y + b.y,
          w: b.w,
          h: b.h,
        });
      }
    }
    return boxes;
  }

  _checkCollisions() {
    const dinoBoxes = this._getDinoBoxes();
    for (const obs of this.obstacles) {
      if (obs.x > this.dino.x + 62 || obs.x + obs.width < this.dino.x) {
        continue;
      }
      const obsBoxes = this._getObstacleBoxes(obs);
      for (const db of dinoBoxes) {
        for (const ob of obsBoxes) {
          if (boxesIntersect(db, ob)) return true;
        }
      }
    }
    return false;
  }

  _triggerGameOver() {
    this.state = 'gameover';
    this.gameOverTime = performance.now();
    this.dino.ducking = false;
    this.dino.speedDrop = false;
    if (this.score > this.highScore) {
      this.highScore = this.score;
      this._saveHighScore();
    }
    this._needsRender = true;
    this.audio.playGameOver(this.variant);
    this.onStateChange('gameover', {
      score: this.score,
      highScore: this.highScore,
      variant: this.variant,
    });
  }

  _getCurrentPalette() {
    const variantSet = PALETTES[this.variant] || PALETTES.classic;
    const set = variantSet[this.theme];
    const t = this.invertProgress;
    const fgT = t < 0.5 ? 0 : 1;
    const active = fgT === 0 ? set.day : set.night;

    const mix = (key) => [
      lerp(set.day[key][0], set.night[key][0], key === 'bg' || key === 'cloud' ? t : fgT),
      lerp(set.day[key][1], set.night[key][1], key === 'bg' || key === 'cloud' ? t : fgT),
      lerp(set.day[key][2], set.night[key][2], key === 'bg' || key === 'cloud' ? t : fgT),
    ];

    return {
      bg: rgbStr(mix('bg')),
      fg: rgbStr(mix('fg')),
      dim: rgbStr(mix('dim')),
      cloud: rgbStr(mix('cloud')),
      moon: rgbStr(mix('moon')),
      star: rgbStr(mix('star')),
      obs: rgbStr(mix('obs')),
      ground: rgbStr(mix('ground')),
      ptero: active.ptero || null,
      skyline: active.skyline || null,
      skylineWin: active.skylineWin || null,
      roadBg: active.roadBg || null,
      roadDash: active.roadDash || null,
      roadEdge: active.roadEdge || null,
      accent: active.accent || null,
    };
  }

  render() {
    const pal = this._getCurrentPalette();
    if (this._lastFsBg !== pal.bg || this._lastFsFg !== pal.fg) {
      this._lastFsBg = pal.bg;
      this._lastFsFg = pal.fg;
      const stageEl = this.canvas.parentElement;
      if (stageEl) {
        stageEl.style.setProperty('--fs-bg', pal.bg);
        stageEl.style.setProperty('--fs-fg', pal.fg);
      }
    }
    const ctx = this.ctx;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.restore();

    this._renderScene(ctx, pal, this.scaleX, this.scaleY, this.offsetX, this.offsetY, {
      originX: this.viewOriginX,
      width: this.viewWidth,
      topY: this.viewTopY,
      height: this.viewHeight,
      isMobile: this.isMobileViewport,
      isPortraitFullscreen: this.isPortraitFullscreen,
    });
  }

  _renderScene(ctx, pal, scaleX, scaleY, offsetX = 0, offsetY = 0, view = null) {
    const v = view || {
      originX: 0,
      width: GAME_WIDTH,
      topY: 0,
      height: GAME_HEIGHT,
      isMobile: false,
      isPortraitFullscreen: false,
    };
    const skyLift = v.isPortraitFullscreen
      ? Math.max(0, Math.min(180, -v.topY * 0.45))
      : 0;
    ctx.save();
    ctx.setTransform(scaleX, 0, 0, scaleY, offsetX, offsetY);
    ctx.imageSmoothingEnabled = false;

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Night sky elements for Night, Batman, Wednesday, Halloween, Godzilla, Santa, Classic dark, or inverted cycle
    const baseNightOpacity =
      ALWAYS_NIGHT_VARIANTS.has(this.variant)
        ? 0.92
        : this.variant === 'joker' && this.theme === 'dark'
          ? 0.72
          : this.variant === 'classic' && this.theme === 'dark'
            ? Math.max(0.7, this.invertProgress) * (1 - (this.invertProgress > 0.5 ? 0.65 : 0))
            : this.invertProgress;

    if (baseNightOpacity > 0.04) {
      const wrapMobile = v.isMobile && v.width < GAME_WIDTH;
      for (let i = 0; i < this.stars.length; i++) {
        const s = this.stars[i];
        const starX = wrapMobile
          ? v.originX + ((((s.x - v.originX) % v.width) + v.width) % v.width)
          : s.x;
        const starY = v.isPortraitFullscreen
          ? s.y - skyLift * (0.4 + (i % 3) * 0.32)
          : s.y;
        drawStar(ctx, starX, starY, s.frame, pal.star, baseNightOpacity * 0.85);
      }
      const renderMoonX = wrapMobile
        ? v.originX + ((((this.moonX - v.originX) % v.width) + v.width) % v.width)
        : this.moonX;
      const renderMoonY = v.isPortraitFullscreen
        ? Math.round(32 - skyLift * 0.72)
        : 32;
      drawMoon(
        ctx,
        renderMoonX,
        renderMoonY,
        this.moonPhase,
        pal.moon,
        pal.bg,
        baseNightOpacity * 0.95,
        this.variant,
        pal.accent
      );
    }

    // Custom parallax world backgrounds (way richer than plain clones!)
    if ((this.variant === 'batman' || this.variant === 'joker') && pal.skyline) {
      drawGothamSkyline(
        ctx,
        CONFIG.GROUND_LINE_Y,
        this.skylineOffset,
        pal.skyline,
        pal.skylineWin,
        this.variant === 'batman' ? 0.75 : 0.45
      );
    } else if (this.variant === 'naruto') {
      drawKonohaBackground(ctx, CONFIG.GROUND_LINE_Y, this.skylineOffset, pal);
    } else if (this.variant === 'squidgame') {
      drawSquidBackground(ctx, CONFIG.GROUND_LINE_Y, this.skylineOffset, pal, this.score);
    } else if (this.variant === 'wednesday') {
      drawWednesdayBackground(ctx, CONFIG.GROUND_LINE_Y, this.skylineOffset, pal);
    } else if (this.variant === 'godzilla') {
      drawGodzillaBackground(ctx, CONFIG.GROUND_LINE_Y, this.skylineOffset, pal);
    } else if (this.variant === 'halloween') {
      drawHalloweenBackground(ctx, CONFIG.GROUND_LINE_Y, this.skylineOffset, pal);
    } else if (this.variant === 'santa') {
      drawSantaBackground(ctx, CONFIG.GROUND_LINE_Y, this.skylineOffset, pal);
    } else if (this.variant === 'mario') {
      drawMarioBackground(ctx, CONFIG.GROUND_LINE_Y, this.skylineOffset, pal);
    }

    // Clouds (skip on moody dark sky worlds for cleaner silhouette contrast)
    if (!ALWAYS_NIGHT_VARIANTS.has(this.variant) || this.variant === 'night') {
      for (let i = 0; i < this.clouds.length; i++) {
        const c = this.clouds[i];
        const cloudY = v.isPortraitFullscreen
          ? Math.round(c.y - skyLift * (i % 2 === 0 ? 0.55 : 0.22))
          : c.y;
        drawSprite(ctx, 'cloud', c.x, cloudY, pal.cloud, 2);
      }
    }

    // Ground: bespoke per world!
    if (this.variant === 'batman' || this.variant === 'joker' || this.variant === 'godzilla') {
      drawAsphaltRoad(
        ctx,
        CONFIG.GROUND_LINE_Y,
        this.groundOffset,
        GAME_WIDTH,
        pal.roadBg || '#374151',
        pal.roadDash || '#e5e7eb',
        pal.roadEdge || '#6b7280'
      );
    } else if (this.variant === 'mario') {
      drawMarioGround(ctx, CONFIG.GROUND_LINE_Y, this.groundOffset, GAME_WIDTH);
    } else if (this.variant === 'santa') {
      drawSnowGround(ctx, CONFIG.GROUND_LINE_Y, this.groundOffset, GAME_WIDTH);
    } else {
      ctx.fillStyle = pal.ground;
      ctx.fillRect(0, CONFIG.GROUND_LINE_Y, GAME_WIDTH, 1.5);
      for (const bump of this.groundBumps) {
        let bx = bump.x - this.groundOffset;
        if (bx < -40) bx += 1200;
        if (bx > GAME_WIDTH + 20) continue;
        if (bump.kind === 'mound') {
          ctx.fillStyle = pal.bg;
          ctx.fillRect(bx, CONFIG.GROUND_LINE_Y - 1, bump.w, 3);
          ctx.fillStyle = pal.ground;
          ctx.fillRect(bx + 2, CONFIG.GROUND_LINE_Y - 2.5, bump.w - 4, 1.5);
          ctx.fillRect(bx, CONFIG.GROUND_LINE_Y - 1, 2, 1.5);
          ctx.fillRect(bx + bump.w - 2, CONFIG.GROUND_LINE_Y - 1, 2, 1.5);
        } else {
          ctx.fillRect(bx, CONFIG.GROUND_LINE_Y + bump.yOff, bump.w, 1.5);
        }
      }
    }

    // Ambient particles & foot/chakra trail puffs
    if (this.trailParticles.length) {
      drawWorldParticles(ctx, 'trail', this.trailParticles);
    }
    if (this.particles.length) {
      drawWorldParticles(ctx, this.variant, this.particles);
    }

    // Obstacles
    for (const obs of this.obstacles) {
      drawObstacleSprite(ctx, obs, pal, this.variant);
    }

    // Player character sprite
    let spriteName = 'dinoIdle';
    const isDucking = this.state === 'playing' && !this.dino.jumping && this.dino.ducking;
    if (this.state === 'gameover') {
      spriteName = 'dinoCrash';
    } else if (this.state === 'idle') {
      spriteName = this.dino.blinking ? 'dinoBlink' : 'dinoIdle';
    } else if (this.dino.jumping) {
      spriteName = this.variant === 'joker' ? 'dinoJump' : 'dinoIdle';
    } else if (isDucking) {
      spriteName = this.dino.animFrame === 0 ? 'dinoDuck1' : 'dinoDuck2';
    } else {
      spriteName = this.dino.animFrame === 0 ? 'dinoRun1' : 'dinoRun2';
    }

    drawPlayerSprite(
      ctx,
      spriteName,
      this.dino.x,
      this.dino.y,
      pal,
      this.variant,
      this.dino.animFrame,
      isDucking,
      2
    );

    // Scoreboard (top-right of active viewport)
    const hudRightX = v.originX + v.width - 14;
    const hudTopY = v.isPortraitFullscreen
      ? Math.max(v.topY + 62, Math.round(v.topY + v.height * 0.24))
      : v.topY + (v.isMobile ? 12 : 14);
    const hudCenterX = v.originX + v.width / 2;

    ctx.font = v.isPortraitFullscreen
      ? '700 15px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
      : '700 13px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
    ctx.textBaseline = 'top';
    ctx.textAlign = 'right';

    const displayScore = this.achievementTimer > 0 ? this.lastAchievement : this.score;
    const scoreText = formatScore(displayScore);
    const scoreWidth = Math.max(40, ctx.measureText(scoreText).width);
    const showScore =
      this.achievementTimer <= 0 ||
      Math.floor(this.achievementTimer / 180) % 2 === 0;

    if (showScore) {
      ctx.fillStyle = pal.fg;
      ctx.fillText(scoreText, hudRightX, hudTopY);
    }

    if (this.highScore > 0) {
      ctx.fillStyle = pal.dim;
      ctx.fillText(`HI ${formatScore(this.highScore)}`, hudRightX - 12 - scoreWidth, hudTopY);
    }

    // Idle prompt
    if (this.state === 'idle') {
      const idleY = v.isPortraitFullscreen
        ? Math.min(CONFIG.GROUND_FEET_Y - 62, Math.round(v.topY + v.height * 0.42))
        : v.isMobile
          ? Math.round(v.topY + v.height * 0.42)
          : 68;
      ctx.textAlign = 'center';
      ctx.font = v.isPortraitFullscreen
        ? '600 12.5px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
        : '600 11.5px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
      ctx.fillStyle = pal.dim;
      ctx.fillText(this.startPrompt, hudCenterX, idleY, v.width - 28);
    }

    // Game Over overlay
    if (this.state === 'gameover') {
      const gameOverY = v.isPortraitFullscreen
        ? Math.min(CONFIG.GROUND_FEET_Y - 102, Math.round(v.topY + v.height * 0.34))
        : v.isMobile
          ? Math.round(v.topY + Math.max(42, v.height * 0.27))
          : 48;
      const restartY = v.isPortraitFullscreen
        ? Math.min(CONFIG.GROUND_FEET_Y - 62, gameOverY + 48)
        : v.isMobile
          ? gameOverY + 46
          : 92;
      drawPixelText(
        ctx,
        'GAME OVER',
        hudCenterX,
        gameOverY,
        pal.fg,
        v.isPortraitFullscreen ? 3 : 2,
        v.isPortraitFullscreen ? 2 : 3
      );
      drawRestartIcon(ctx, hudCenterX, restartY, pal.bg, pal.fg);
    }

    ctx.restore();
  }

  captureScreenshot(playerName = '') {
    const scale = 2;
    const off = document.createElement('canvas');
    off.width = GAME_WIDTH * scale;
    off.height = GAME_HEIGHT * scale;
    const octx = off.getContext('2d');
    const pal = this._getCurrentPalette();
    this._renderScene(octx, pal, scale, scale, 0, 0);

    const cleanName = String(playerName || '').trim().slice(0, 16);
    const parts = [];
    if (this.variant !== 'classic') parts.push(this.variant.toUpperCase());
    if (cleanName && cleanName !== 'Anonym' && cleanName !== 'Guest') parts.push(cleanName);
    const stamp = parts.join(' · ');

    if (stamp) {
      octx.save();
      octx.setTransform(scale, 0, 0, scale, 0, 0);
      octx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
      octx.textBaseline = 'top';
      octx.textAlign = 'left';
      octx.fillStyle = pal.dim;
      octx.fillText(stamp, 14, 15);
      octx.restore();
    }

    return {
      dataUrl: off.toDataURL('image/png'),
      score: formatScore(this.score),
    };
  }

  destroy() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
  }
}
