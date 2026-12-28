/**
 * Authentic multi-color pixel-art sprite matrices for Chrome Dino Runner
 * and all 5 standalone versions:
 *   - Original (classic monochrome chrome://dino T-Rex)
 *   - Night    (vibrant blue T-Rex on pitch-black starry sky)
 *   - Color    (coral-orange T-Rex, green cacti, golden sand ground)
 *   - Dina     (pink female T-Rex with expressive eye, lashes & bow)
 *   - Batman   (actual pixel-art Batman superhero vs. Joker villains & drones)
 *   - Joker    (actual pixel-art Joker in crimson suit & yellow vest)
 *
 * Zero external image dependencies: every character, obstacle, road, skyline,
 * moon, star, bitmap glyph, and restart button renders crisp integer-snapped
 * pixels directly onto the canvas at any devicePixelRatio.
 */

import {
  EXTRA_COLOR_MAPS,
  EXTRA_SPRITES,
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
} from './extra-sprites.js';

export {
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
};

const RAW_SPRITES = {
  // Standing / Idle T-Rex (22x23 grid -> 44x46 logical px at scale 2)
  dinoIdle: [
    '           ########   ',
    '          # #######   ',
    '          ##########  ',
    '          ##########  ',
    '          ##########  ',
    '          ######      ',
    '          #########   ',
    '#        #####        ',
    '#       ######        ',
    '##    ########  #     ',
    '###  ######### ##     ',
    '#### #########        ',
    ' #############        ',
    '  ###########         ',
    '   #########          ',
    '    #######           ',
    '    ##   ##           ',
    '    ##   ##           ',
    '    ##   ##           ',
    '    #    ##           ',
    '    ##   ###          ',
    '                      ',
    '                      ',
  ],
  dinoBlink: [
    '           ########   ',
    '          ##########  ',
    '          ##########  ',
    '          ##########  ',
    '          ##########  ',
    '          ######      ',
    '          #########   ',
    '#        #####        ',
    '#       ######        ',
    '##    ########  #     ',
    '###  ######### ##     ',
    '#### #########        ',
    ' #############        ',
    '  ###########         ',
    '   #########          ',
    '    #######           ',
    '    ##   ##           ',
    '    ##   ##           ',
    '    ##   ##           ',
    '    #    ##           ',
    '    ##   ###          ',
    '                      ',
    '                      ',
  ],
  dinoRun1: [
    '           ########   ',
    '          # #######   ',
    '          ##########  ',
    '          ##########  ',
    '          ##########  ',
    '          ######      ',
    '          #########   ',
    '#        #####        ',
    '#       ######        ',
    '##    ########  #     ',
    '###  ######### ##     ',
    '#### #########        ',
    ' #############        ',
    '  ###########         ',
    '   #########          ',
    '    #######           ',
    '    ##   ##           ',
    '    ##   ###          ',
    '    #                 ',
    '    ##                ',
    '                      ',
    '                      ',
    '                      ',
  ],
  dinoRun2: [
    '           ########   ',
    '          # #######   ',
    '          ##########  ',
    '          ##########  ',
    '          ##########  ',
    '          ######      ',
    '          #########   ',
    '#        #####        ',
    '#       ######        ',
    '##    ########  #     ',
    '###  ######### ##     ',
    '#### #########        ',
    ' #############        ',
    '  ###########         ',
    '   #########          ',
    '    #######           ',
    '    ##   ##           ',
    '    ###  ##           ',
    '         #            ',
    '         ##           ',
    '                      ',
    '                      ',
    '                      ',
  ],
  dinoCrash: [
    '           ########   ',
    '          #  ######   ',
    '          #  #######  ',
    '          ## #######  ',
    '          ##########  ',
    '          ######      ',
    '          #########   ',
    '#        #####        ',
    '#       ######        ',
    '##    ########  #     ',
    '###  ######### ##     ',
    '#### #########        ',
    ' #############        ',
    '  ###########         ',
    '   #########          ',
    '    #######           ',
    '    ##   ##           ',
    '    ##   ##           ',
    '    ##   ##           ',
    '    #    ##           ',
    '    ##   ###          ',
    '                      ',
    '                      ',
  ],
  dinoDuck1: [
    '                      ###### ',
    '                     # ######',
    '#        ########   #########',
    '##     ######################',
    '###  ########################',
    '#############################',
    ' ########################### ',
    '  ###################        ',
    '   ##############  #         ',
    '    ##  ##  ##    ##         ',
    '    ##  ##  ##               ',
    '    #   ###                  ',
    '    ##                       ',
    '                             ',
    '                             ',
  ],
  dinoDuck2: [
    '                      ###### ',
    '                     # ######',
    '#        ########   #########',
    '##     ######################',
    '###  ########################',
    '#############################',
    ' ########################### ',
    '  ###################        ',
    '   ##############  #         ',
    '    ##  ##  ##    ##         ',
    '    ### ##  ##               ',
    '        #                    ',
    '        ##                   ',
    '                             ',
    '                             ',
  ],
  cactusSmall: [
    '   ###   ',
    '   ###   ',
    '   ###   ',
    '#  ###   ',
    '#  ###  #',
    '#  ###  #',
    '#  ###  #',
    '######  #',
    '######  #',
    '   ######',
    '   ######',
    '   ###   ',
    '   ###   ',
    '   ###   ',
    '   ###   ',
    '   ###   ',
    '   ###   ',
    '   ###   ',
  ],
  cactusLarge: [
    '    ####    ',
    '    ####    ',
    '    ####    ',
    '    ####    ',
    '#   ####    ',
    '#   ####   #',
    '#   ####   #',
    '#   ####   #',
    '#   ####   #',
    '##  ####   #',
    '########   #',
    '########  ##',
    '    ########',
    '    ########',
    '    ####    ',
    '    ####    ',
    '    ####    ',
    '    ####    ',
    '    ####    ',
    '    ####    ',
    '    ####    ',
    '    ####    ',
    '    ####    ',
    '    ####    ',
    '    ####    ',
  ],
  pteroUp: [
    '        ##             ',
    '        ###            ',
    '        ####           ',
    '        #####          ',
    '     #  ######         ',
    '    ##  #######        ',
    '   ### #########       ',
    '  ################     ',
    ' ##################    ',
    '###### #############   ',
    '        ############## ',
    '         ####  ####### ',
    '          ###   ###    ',
    '                       ',
    '                       ',
    '                       ',
    '                       ',
    '                       ',
    '                       ',
  ],
  pteroDown: [
    '                       ',
    '                       ',
    '                       ',
    '     #                 ',
    '    ##                 ',
    '   ###                 ',
    '  #####                ',
    ' ######                ',
    '#####################  ',
    '###################### ',
    '     #############     ',
    '       #######         ',
    '       ######          ',
    '       #####           ',
    '       ####            ',
    '       ###             ',
    '       ##              ',
    '       #               ',
    '                       ',
  ],
  cloud: [
    '         ####          ',
    '        #    #         ',
    '      ##      ###      ',
    '   ###           ###   ',
    ' ##                 #  ',
    '#                    # ',
    '###################### ',
  ],
};

// ---------------------------------------------------------------------------
// Multi-color Pixel Art Color Maps
// ---------------------------------------------------------------------------
const BATMAN_COLORS = {
  K: '#12151c', // cowl / boots / gloves / cape outline
  C: '#1f2636', // dark slate cape
  G: '#6f7785', // grey Batsuit
  S: '#4e5563', // darker suit shading
  P: '#f2c199', // peach skin (face & arms)
  Y: '#f5c518', // yellow bat emblem & utility belt
  W: '#f8fafc', // crisp white eye slit
  B: '#1d4ed8', // subtle blue gauntlet/boot highlight
};

const JOKER_COLORS = {
  H: '#168a3e', // vibrant green slicked hair
  L: '#4ade80', // toxic-green hair highlight
  E: '#12562e', // deep emerald hair shadow
  W: '#f8fafc', // chalk-white clown face / gloves
  S: '#cbd5e1', // subtle cool face/glove shadow
  R: '#c21c24', // vivid crimson suit coat
  D: '#7f1d1d', // deep crimson coat shading
  Y: '#facc15', // golden-yellow vest
  O: '#ca8a04', // vest shadow / buttons
  G: '#0f766e', // teal-green collared shirt
  T: '#14b8a6', // teal shirt highlight
  B: '#2563eb', // iconic blue eye makeup accent
  M: '#e11d48', // bright crimson nose & smile lips
  N: '#3a4252', // subtle dark-mode shoe highlight
  K: '#14141a', // crisp ink outline / dark hair root / shoes
};

const HAZARD_COLORS = {
  K: '#1c2026', // dark metal / outline
  M: '#475569', // steel body
  S: '#64748b', // steel highlight
  Y: '#facc15', // hazard yellow
  R: '#ef4444', // danger red / fuse
  O: '#f97316', // flame spark
  W: '#f8fafc', // white highlight
  G: '#22c55e', // toxic / neon green
  B: '#1e3a8a', // bat-steel blue
  P: '#9333ea', // joker purple
};

// ---------------------------------------------------------------------------
// Complete Pixel-Art BATMAN (22x23 -> 44x46 logical px at scale 2)
// Matches the raised-fist LEGO/pixel Batman from chromedino.com/batman/
// ---------------------------------------------------------------------------
const BATMAN_IDLE = [
  '        K    K   PP   ',
  '        KKKKKK   PP   ',
  '        KWWKWK   KK   ',
  '        KPPPPK   PP   ',
  '        KPPPPK   PP   ',
  '       CKKKKKKGG PP   ',
  '      CCGGYYYGGGP     ',
  '     CCGGKYYYYGG      ',
  '     CCGGGGGGGGG      ',
  '     CCGSGGGGGGS      ',
  '     CC KYYYYYYK      ',
  '     CC GGGGGGGG      ',
  '     CC KKKKKKKK      ',
  '     CC GGG  GGG      ',
  '     CC KGG  GGK      ',
  '      C GGB  BGG      ',
  '        GGB  BGG      ',
  '        KKK  KKK      ',
  '        KKK  KKK      ',
  '        KKK  KKK      ',
  '       KKKK  KKKK     ',
  '                      ',
  '                      ',
];

const BATMAN_RUN1 = [
  '        K    K        ',
  '        KKKKKK        ',
  '        KWWKWK        ',
  '        KPPPPK        ',
  '        KPPPPK        ',
  '     CCKKKKKKKKK      ',
  '    CCCGGGGYYGGGPP    ',
  '   CCCGGGKYYYYGGPP    ',
  '   CCCGGGGGGGGGGKK    ',
  '   CCCKSGGGGGGS       ',
  '    CC KYYYYYYK       ',
  '     C GGGGGGGG       ',
  '       KKKKKKKK       ',
  '      GGG   GGG       ',
  '     KGG     GGK      ',
  '    BGG       GGK     ',
  '    KKK        KKK    ',
  '   KKKK        KKK    ',
  '                      ',
  '                      ',
  '                      ',
  '                      ',
  '                      ',
];

const BATMAN_RUN2 = [
  '        K    K        ',
  '        KKKKKK        ',
  '        KWWKWK        ',
  '        KPPPPK        ',
  '        KPPPPK        ',
  '      CCKKKKKKKK      ',
  '     CCGGGGYYGGG      ',
  '    CCCGGKYYYYGG      ',
  '    CCGGGGGGGGGGPP    ',
  '    CCKGGSGGGSGGPP    ',
  '     C KYYYYYYK KK    ',
  '       GGGGGGGG       ',
  '       KKKKKKKK       ',
  '        GGG GG        ',
  '        GGK GG        ',
  '        KKK  BGG      ',
  '       KKK   KKK      ',
  '       KKK   KKKK     ',
  '                      ',
  '                      ',
  '                      ',
  '                      ',
  '                      ',
];

const BATMAN_CRASH = [
  '      K    K          ',
  '      KKKKKK          ',
  '      KWWKWW          ',
  '      KPPPPK          ',
  '      KPWWPK          ',
  '   CCKKKKKKKK  PP     ',
  '  CCGGGGYYGGGGPP      ',
  ' CCCGGGKYYYYGG        ',
  ' CCGGGGGGGGGGS        ',
  '  C  KYYYYYYK         ',
  '     GGGGGGGG         ',
  '     KKKKKKKK         ',
  '    GGG   GGGG        ',
  '   KGG     BGGK       ',
  '   KKK      KKKK      ',
  '  KKKK       KKK      ',
  '                      ',
  '                      ',
  '                      ',
  '                      ',
  '                      ',
  '                      ',
  '                      ',
];

const BATMAN_DUCK1 = [
  '                      ',
  '         K    K       ',
  '     CCKKKKKKKKK      ',
  '   CCCCCKWWKWKGGPP    ',
  '  CCCCCGGPPPPGGKK     ',
  ' CCCCCCGGKYYYYGG      ',
  '  CCCCCCKYYYYYYK      ',
  '    CC GGGGGGGGG      ',
  '       KKKKKKKK       ',
  '      KGG   GGK       ',
  '     KKK    KKKK      ',
  '    KKKK    KKKK      ',
  '                      ',
  '                      ',
  '                      ',
];

const BATMAN_DUCK2 = [
  '                      ',
  '         K    K       ',
  '      CCKKKKKKKK      ',
  '    CCCCKWWKWKGG      ',
  '   CCCCGGPPPPGGPP     ',
  '  CCCCCGGKYYYYGGKK    ',
  '   CCCCC KYYYYYYK     ',
  '     CC GGGGGGGG      ',
  '        KKKKKKKK      ',
  '        KGG  BGG      ',
  '       KKK   KKK      ',
  '       KKKK KKKK      ',
  '                      ',
  '                      ',
  '                      ',
];

// ---------------------------------------------------------------------------
// Complete Pixel-Art JOKER (24x21 -> 48x42 logical px at scale 2, duck 24x13)
// Right-facing side-profile runner: slicked green hair, outlined chalk-white
// clown face with blue eye mark & crimson grin, teal shirt, yellow vest,
// crimson coat & dark dress shoes — boots grounded flush on the asphalt.
// ---------------------------------------------------------------------------
const JOKER_IDLE = [
  '       EELLLLHHK        ',
  '      EHLLLLHHHHK       ',
  '     EHHLLHHHEEKK       ',
  '     EHHEHEKWWWWK       ',
  '      EHEEKWWBKWK       ',
  '       EKWWWWWWMMK      ',
  '        KWSWMMMWK       ',
  '        KWWMMWWK        ',
  '       KKGGTTGGK        ',
  '      KRRRGGYGRRK       ',
  '     KDRRRGYYYGRRK      ',
  '     KDRRGGYOYGRRK      ',
  '     KDRRRYOYOGRRK      ',
  '     KWKRRYYYYRKWK      ',
  '      KDRRRYOYRRK       ',
  '      KDRRK  RRRK       ',
  '      KDRRK  RRRK       ',
  '      KDRK   RRDK       ',
  '      KRRK   RRDK       ',
  '      KNNK   KNNK       ',
  '      KKKKK  KKKKK      ',
];

const JOKER_RUN1 = [
  '        EELLLLHHK       ',
  '       EHLLLLHHHHK      ',
  '      EHHLLHHHEEKK      ',
  '      EHHEHEKWWWWK      ',
  '       EHEEKWWBKWK      ',
  '        EKWWWWWWMMK     ',
  '         KWSWMMMWK      ',
  '         KWWMMWWK       ',
  '       KKGGTTGGK        ',
  '      KRRRGGYGRRRKK     ',
  '    KKDRRRGYYYGRRRKWK   ',
  '   KDRRRGGYOYGRRRK KK   ',
  '  KDRRKKRRYYYYRKK       ',
  '  KWK  KDRRYOYRK        ',
  '   K  KDRRK RRRRK       ',
  '     KDRRK   RRRRK      ',
  '    KDRRK     RRRDK     ',
  '   KDRRK       RRRK     ',
  '  KDRK         KRRK     ',
  '  KNNK         KNNK     ',
  '  KKKKK        KKKKK    ',
];

const JOKER_RUN2 = [
  '         EELLLLHHK      ',
  '        EHLLLLHHHHK     ',
  '       EHHLLHHHEEKK     ',
  '       EHHEHEKWWWWK     ',
  '        EHEEKWWBKWK     ',
  '         EKWWWWWWMMK    ',
  '          KWSWMMMWK     ',
  '          KWWMMWWK      ',
  '        KKGGTTGGK       ',
  '     KKKRRRGGYGRRK      ',
  '    KDRRRRRGYYYGRRK     ',
  '   KDRRRKGGYOYGRRRRK    ',
  '  KWKK  KRRYYYYRRKWK    ',
  '   K    KDRRYOYRKKK     ',
  '        KRRK RRRK       ',
  '        KRRK KRRK       ',
  '       KDRK   RRRK      ',
  '       KRRK   KRRK      ',
  '       KNNK   KNNK      ',
  '      KNNKK   KNNK      ',
  '      KKKKK   KKKKK     ',
];

const JOKER_JUMP = [
  '        EELLLLHHK       ',
  '       EHLLLLHHHHK      ',
  '      EHHLLHHHEEKK      ',
  '      EHHEHEKWWWWK      ',
  '       EHEEKWWBKWK      ',
  '  KWK   EKWWWWWWMMK KWK ',
  '  KRRK   KWSWMMMWK KRRK ',
  '   KRRK  KWWMMWWKKKRRK  ',
  '    KRRKKKGGTTGGKRRRK   ',
  '     KRRRRGGYOYGRRRK    ',
  '      KDRRGYYYYYRKK     ',
  '     KKDRRGYOYOYRK      ',
  '    KDRRRRRYYYYRRK      ',
  '     KKKDRRRYOYRRK      ',
  '       KDRRK  RRRK      ',
  '      KDRRK   KRRRK     ',
  '      KNNK     KNNK     ',
  '     KKKKK     KKKKK    ',
  '                        ',
  '                        ',
  '                        ',
];

const JOKER_CRASH = [
  '      EELLLLHHK         ',
  '     EHLLLLHHHHK        ',
  '    EHLLLHHHEEKK        ',
  '    EHEEHEKWWWWK        ',
  '     EHEEKWBWKWK        ',
  '  KWK EKWWBWWMMK   KWK  ',
  '  KRRK KWSWMMMWK  KRRK  ',
  '   KRRK KWWMMWWK KRRK   ',
  '    KRRKKKGGTTGGKRRK    ',
  '     KRRRRGGYYYGRRK     ',
  '      KDRRGGYOYGRK      ',
  '      KDRRGYYYYRRK      ',
  '      KDRRRYOYRRK       ',
  '     KDRRK  RRRRK       ',
  '     KDRRK   RRRK       ',
  '    KDRRK    DRRK       ',
  '    KRRK     KRRK       ',
  '    KRRK     KRRK       ',
  '    KNNK     KNNK       ',
  '    KNNK     KNNK       ',
  '   KKKKK     KKKKK      ',
];

const JOKER_DUCK1 = [
  '              EELLLLHHK ',
  '       KKK   EHLLLLHHHHK',
  '    KKDRRRKK EHHLLHHEEKK',
  '   KDRRRRRRRKEHEHEKWWWWK',
  '  KDRRRRRRGGKTGGKWWBKWK ',
  ' KDRRRRGGYYYYYGGWWWWMMK ',
  '  KKKDRRGGYOYOGWSWMMWK  ',
  '    KDRRRYYYYRKKWWMMK   ',
  '   KDRRRK RRRRK KKKK    ',
  '  KDRRK    RRRDK        ',
  '  KNNK     KNNK         ',
  '  KNNK     KNNK         ',
  '  KKKKK    KKKKK        ',
];

const JOKER_DUCK2 = [
  '              EELLLLHHK ',
  '        KK   EHLLLLHHHHK',
  '     KKDRRKK EHHLLHHEEKK',
  '   KKDRRRRRRKEHEHEKWWWWK',
  '  KDRRRRRRGGKTGGKWWBKWK ',
  ' KDRRRRGGYYYYYGGWWWWMMK ',
  '  KKDRRRGGYOYOGWSWMMWK  ',
  '    KDRRRYYYYRKKWWMMK   ',
  '     KRRRK RRRRK KKKK   ',
  '     KRRK   DRRK        ',
  '     KNNK   KNNK        ',
  '     KNNK   KNNK        ',
  '     KKKKK  KKKKK       ',
];

// ---------------------------------------------------------------------------
// Obstacles for Batman (Joker hazard, Gotham bomb crate, flying bat drone)
// ---------------------------------------------------------------------------
const BAT_OBS_JOKER = [
  '    HHLLHH  ',
  '   HHLLLLHH ',
  '   HWWWWBWH ',
  '   HWMMMWMW ',
  '    WMMMWW  ',
  '   GGGGGG   ',
  '  RRGYYGGRR ',
  ' WRRGYYGRRW ',
  ' DRRYYYYRRD ',
  '  RRRYYRRR  ',
  '  RRR  RRR  ',
  '  DRR  RRD  ',
  '  KKK  KKK  ',
  ' KKKK  KKKK ',
];

const BAT_OBS_BOMB = [
  '     O      ',
  '    ORO     ',
  '     R      ',
  '   KKKKK    ',
  '  KMMMMMK   ',
  ' KMMWWMMMK  ',
  ' KMWMMMMMK  ',
  ' KMMMMMMMMK ',
  ' KMMMRRMMMK ',
  ' KMMMMMMMMK ',
  '  KMMMMMMK  ',
  '   KKKKKK   ',
  '  KKKKKKKK  ',
];

const BAT_OBS_BARREL = [
  '  YYYYYYYY  ',
  ' KKKKKKKKKK ',
  ' KPPPPPPPPK ',
  ' KPYPYPYPYK ',
  ' KPPPPPPPPK ',
  ' KGGPGGPGGK ',
  ' KPPPPPPPPK ',
  ' KKKKKKKKKK ',
  ' KPPPPPPPPK ',
  ' KPYPYPYPYK ',
  ' KPPPPPPPPK ',
  '  KKKKKKKK  ',
];

const FLYING_BAT_UP = [
  'KK                 KK',
  'KKK               KKK',
  'KKKKK           KKKKK',
  'KKKKKKK  KKK  KKKKKKK',
  ' KKKKKKKKYKYKKKKKKKK ',
  '   KKKKKKKKKKKKKKK   ',
  '     KKKKKKKKKKK     ',
  '        KKKKK        ',
];

const FLYING_BAT_DOWN = [
  '        KKKKK        ',
  '     KKKYKYKKK       ',
  '   KKKKKKKKKKKKK     ',
  ' KKKKKKKKKKKKKKKKK   ',
  'KKKKKKK  KKK  KKKKKKK',
  'KKKKK           KKKKK',
  'KKK               KKK',
  'KK                 KK',
];

// ---------------------------------------------------------------------------
// Obstacles for Joker (Gotham police barricade, Bat-crate, flying Batarang)
// ---------------------------------------------------------------------------
const JOKER_OBS_BARRICADE = [
  '  WWWWWWWW  ',
  ' KYYKKYYKKK ',
  ' KKYKKYYKKY ',
  ' KYYKKYYKKK ',
  ' KKKKKKKKKK ',
  '  MM    MM  ',
  '  MM    MM  ',
  '  MM    MM  ',
  '  MM    MM  ',
  '  MM    MM  ',
  ' KKMM  MMKK ',
  ' KKKK  KKKK ',
];

const JOKER_OBS_BATCRATE = [
  '  KKKKKKKK  ',
  ' KBBBBBBBBK ',
  ' KBSBBBBBSK ',
  ' KBBKBBKBBK ',
  ' KBKKKKKKBK ',
  ' KBBYYYYBBK ',
  ' KBKKKKKKBK ',
  ' KBBKBBKBBK ',
  ' KBSBBBBBSK ',
  ' KBBBBBBBBK ',
  '  KKKKKKKK  ',
];

const BATARANG_1 = [
  'KK   KKK   KK',
  'KKKKKKYKKKKKK',
  ' KKKKKKKKKKK ',
  '   KKK KKK   ',
  '    K   K    ',
];

const BATARANG_2 = [
  '    K   K    ',
  '   KKK KKK   ',
  ' KKKKKKKKKKK ',
  'KKKKKKYKKKKKK',
  'KK   KKK   KK',
];

// Authentic 5x7 pixel bitmap font for "GAME OVER"
const BITMAP_FONT = {
  G: [' ### ', '#   #', '#    ', '# ###', '#   #', '#   #', ' ### '],
  A: [' ### ', '#   #', '#   #', '#####', '#   #', '#   #', '#   #'],
  M: ['#   #', '## ##', '# # #', '# # #', '#   #', '#   #', '#   #'],
  E: ['#####', '#    ', '#    ', '#### ', '#    ', '#    ', '#####'],
  O: [' ### ', '#   #', '#   #', '#   #', '#   #', '#   #', ' ### '],
  V: ['#   #', '#   #', '#   #', '#   #', '#   #', ' # # ', '  #  '],
  R: ['#### ', '#   #', '#   #', '#### ', '# #  ', '#  # ', '#   #'],
  ' ': ['     ', '     ', '     ', '     ', '     ', '     ', '     '],
};

// Offscreen integer-pixel sprite caches so Canvas 2D draws completely solid,
// seamless nearest-neighbor sprites with zero inter-row anti-aliasing lines
// or dots at any fractional devicePixelRatio or zoom level.
const _monoSpriteCache = new Map();
const _gridSpriteCache = new WeakMap();

function _getOffscreenContext(w, h) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  return ctx ? { canvas: c, ctx } : null;
}

function _getMonoSpriteCanvas(rows, color) {
  const key = rows.join('\n') + '\0' + color;
  let cached = _monoSpriteCache.get(key);
  if (cached) return cached;
  const h = rows.length;
  const w = rows[0].length;
  const off = _getOffscreenContext(w, h);
  if (!off) return null;
  off.ctx.fillStyle = color;
  for (let r = 0; r < h; r++) {
    const row = rows[r];
    let c = 0;
    while (c < row.length) {
      if (row[c] === '#') {
        const start = c;
        while (c < row.length && row[c] === '#') c++;
        off.ctx.fillRect(start, r, c - start, 1);
      } else {
        c++;
      }
    }
  }
  _monoSpriteCache.set(key, off.canvas);
  return off.canvas;
}

function _getColorGridCanvas(rows, colorMap) {
  let mapForRows = _gridSpriteCache.get(rows);
  if (!mapForRows) {
    mapForRows = new Map();
    _gridSpriteCache.set(rows, mapForRows);
  }
  const colorKey = Object.keys(colorMap)
    .sort()
    .map((k) => k + ':' + colorMap[k])
    .join('|');
  let cached = mapForRows.get(colorKey);
  if (cached) return cached;
  const h = rows.length;
  const w = rows[0].length;
  const off = _getOffscreenContext(w, h);
  if (!off) return null;
  for (let r = 0; r < h; r++) {
    const row = rows[r];
    let c = 0;
    while (c < row.length) {
      const ch = row[c];
      if (ch !== ' ' && colorMap[ch]) {
        const start = c;
        while (c < row.length && row[c] === ch) c++;
        off.ctx.fillStyle = colorMap[ch];
        off.ctx.fillRect(start, r, c - start, 1);
      } else {
        c++;
      }
    }
  }
  mapForRows.set(colorKey, off.canvas);
  return off.canvas;
}

/**
 * Draw a single-color bitmap sprite directly onto a 2D context.
 * Uses an offscreen 1:1 integer-pixel canvas drawn with nearest-neighbor
 * scaling so sprites stay 100% solid with no visible dots or row seams.
 */
export function drawSprite(ctx, name, x, y, color, pixelScale = 2) {
  const rows = RAW_SPRITES[name];
  if (!rows) return;
  const rx = Math.round(x);
  const ry = Math.round(y);
  const cached = _getMonoSpriteCanvas(rows, color);
  if (cached) {
    const prevSmooth = ctx.imageSmoothingEnabled;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(
      cached,
      rx,
      ry,
      cached.width * pixelScale,
      cached.height * pixelScale
    );
    ctx.imageSmoothingEnabled = prevSmooth;
    return;
  }
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    let c = 0;
    while (c < row.length) {
      if (row[c] === '#') {
        const start = c;
        while (c < row.length && row[c] === '#') c++;
        ctx.rect(
          rx + start * pixelScale,
          ry + r * pixelScale,
          (c - start) * pixelScale,
          pixelScale
        );
      } else {
        c++;
      }
    }
  }
  ctx.fill();
}

/**
 * Draw a multi-color pixel-art grid where each non-space character maps to a hex color.
 * Uses an offscreen 1:1 integer-pixel canvas drawn with nearest-neighbor
 * scaling so characters stay 100% solid with no visible dots or row seams.
 */
export function drawColorGrid(ctx, rows, colorMap, x, y, pixelScale = 2) {
  const rx = Math.round(x);
  const ry = Math.round(y);
  const cached = _getColorGridCanvas(rows, colorMap);
  if (cached) {
    const prevSmooth = ctx.imageSmoothingEnabled;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(
      cached,
      rx,
      ry,
      cached.width * pixelScale,
      cached.height * pixelScale
    );
    ctx.imageSmoothingEnabled = prevSmooth;
    return;
  }
  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    let c = 0;
    while (c < row.length) {
      const ch = row[c];
      if (ch !== ' ' && colorMap[ch]) {
        const start = c;
        while (c < row.length && row[c] === ch) c++;
        ctx.fillStyle = colorMap[ch];
        ctx.fillRect(
          rx + start * pixelScale,
          ry + r * pixelScale,
          (c - start) * pixelScale,
          pixelScale
        );
      } else {
        c++;
      }
    }
  }
}

/**
 * Draw the player character for each distinct game version:
 *   - 'classic': authentic monochrome Chrome Dino
 *   - 'night':   blue T-Rex with crisp white glowing eye
 *   - 'color':   coral-orange T-Rex with warm dark eye & subtle peach belly
 *   - 'dina':    pink female T-Rex with expressive eye, lashes & tiny bow
 *   - 'batman':  actual pixel-art Batman superhero (NOT a dino!)
 *   - 'joker':   actual pixel-art Joker character (NOT a dino!)
 */
export function drawPlayerSprite(
  ctx,
  spriteName,
  x,
  y,
  pal,
  variant = 'classic',
  animFrame = 0,
  ducking = false,
  pixelScale = 2
) {
  const rx = Math.round(x);
  const ry = Math.round(y);

  // --- BATMAN (complete superhero pixel sprite) ---
  if (variant === 'batman') {
    let grid = BATMAN_IDLE;
    if (spriteName === 'dinoCrash') {
      grid = BATMAN_CRASH;
    } else if (ducking) {
      grid = animFrame === 0 ? BATMAN_DUCK1 : BATMAN_DUCK2;
    } else if (spriteName === 'dinoRun1') {
      grid = BATMAN_RUN1;
    } else if (spriteName === 'dinoRun2') {
      grid = BATMAN_RUN2;
    }
    drawColorGrid(ctx, grid, BATMAN_COLORS, rx, ry, pixelScale);
    return;
  }

  // --- JOKER (complete villain pixel sprite, 24x21 grounded flush) ---
  if (variant === 'joker') {
    let grid = JOKER_IDLE;
    if (spriteName === 'dinoCrash') {
      grid = JOKER_CRASH;
    } else if (ducking) {
      grid = animFrame === 0 ? JOKER_DUCK1 : JOKER_DUCK2;
    } else if (spriteName === 'dinoJump') {
      grid = JOKER_JUMP;
    } else if (spriteName === 'dinoRun1') {
      grid = JOKER_RUN1;
    } else if (spriteName === 'dinoRun2') {
      grid = JOKER_RUN2;
    }
    drawColorGrid(ctx, grid, JOKER_COLORS, rx - 2, ry, pixelScale);
    return;
  }

  // --- MARIO (align boots flush on top of the green grass strip at y=130) ---
  if (variant === 'mario') {
    const pack = EXTRA_SPRITES.mario;
    let grid = pack.idle;
    if (spriteName === 'dinoCrash') {
      grid = pack.crash;
    } else if (ducking) {
      grid = animFrame === 0 ? pack.duck1 : pack.duck2;
    } else if (spriteName === 'dinoRun1') {
      grid = pack.run1;
    } else if (spriteName === 'dinoRun2') {
      grid = pack.run2;
    }
    let lastRow = grid.length - 1;
    while (lastRow > 0 && grid[lastRow].trim().length === 0) lastRow--;
    const boxHeight = ducking ? 26 : 42;
    // GROUND_FEET_Y (133) is 3px below GROUND_LINE_Y (130, top of grass strip).
    // Trim Mario's bottom blank sprite padding so his boots rest flush on y=130.
    const drawY = ry + boxHeight - 3 - (lastRow + 1) * pixelScale;
    drawColorGrid(ctx, grid, EXTRA_COLOR_MAPS.mario, rx, drawY, pixelScale);
    return;
  }

  // --- 7 NEW STANDALONE EDITIONS (naruto, squidgame, wednesday, godzilla, halloween, santa, mario) ---
  if (EXTRA_SPRITES[variant] && EXTRA_COLOR_MAPS[variant]) {
    const pack = EXTRA_SPRITES[variant];
    let grid = pack.idle;
    if (spriteName === 'dinoCrash') {
      grid = pack.crash;
    } else if (ducking) {
      grid = animFrame === 0 ? pack.duck1 : pack.duck2;
    } else if (spriteName === 'dinoRun1') {
      grid = pack.run1;
    } else if (spriteName === 'dinoRun2') {
      grid = pack.run2;
    }
    drawColorGrid(ctx, grid, EXTRA_COLOR_MAPS[variant], rx, ry, pixelScale);
    return;
  }

  // --- T-Rex Variants: classic, night, color, dina ---
  drawSprite(ctx, spriteName, rx, ry, pal.fg, pixelScale);

  if (variant === 'night') {
    // Crisp bright white eye for Night blue dino
    if (spriteName !== 'dinoBlink') {
      ctx.fillStyle = '#e0f2fe';
      if (ducking) {
        ctx.fillRect(rx + 46, ry + 2, 2, 2);
      } else {
        ctx.fillRect(rx + 22, ry + 2, 2, 2);
      }
    }
    return;
  }

  if (variant === 'color') {
    // Crisp white eye with tiny dark pupil + warm cream belly accent
    if (!ducking && spriteName !== 'dinoBlink') {
      ctx.fillStyle = '#fff7ed';
      ctx.fillRect(rx + 22, ry + 2, 3, 3);
      ctx.fillStyle = '#7c2d12';
      ctx.fillRect(rx + 24, ry + 3, 1, 2);
      // Warm peach belly highlight
      ctx.fillStyle = '#fdba74';
      ctx.fillRect(rx + 20, ry + 20, 6, 8);
    } else if (ducking && spriteName !== 'dinoBlink') {
      ctx.fillStyle = '#fff7ed';
      ctx.fillRect(rx + 46, ry + 2, 2, 2);
    }
    return;
  }

  if (variant === 'dina') {
    // Female pink dino: expressive round eye, eyelashes & cute magenta bow!
    if (ducking) {
      // Cute dark eye + white sparkle + tiny lashes
      ctx.fillStyle = '#3b1025';
      ctx.fillRect(rx + 46, ry + 2, 4, 4);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(rx + 48, ry + 2, 2, 2);
      // Tiny eyelashes
      ctx.fillStyle = '#3b1025';
      ctx.fillRect(rx + 44, ry + 1, 2, 1);
      ctx.fillRect(rx + 45, ry + 0, 2, 1);
      // Cute magenta bow near head
      ctx.fillStyle = '#db2777';
      ctx.fillRect(rx + 42, ry - 3, 2, 2);
      ctx.fillRect(rx + 46, ry - 3, 2, 2);
      ctx.fillStyle = '#be185d';
      ctx.fillRect(rx + 44, ry - 2, 2, 2);
      // Rosy cheek blush
      ctx.fillStyle = '#fb7185';
      ctx.fillRect(rx + 48, ry + 7, 3, 2);
    } else {
      // Cute expressive eye + sparkle (unless blinking)
      if (spriteName !== 'dinoBlink') {
        ctx.fillStyle = '#3b1025';
        ctx.fillRect(rx + 22, ry + 2, 4, 4);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(rx + 24, ry + 2, 2, 2);
        // Lashes
        ctx.fillStyle = '#3b1025';
        ctx.fillRect(rx + 20, ry + 1, 2, 1);
        ctx.fillRect(rx + 21, ry + 0, 2, 1);
      } else {
        ctx.fillStyle = '#3b1025';
        ctx.fillRect(rx + 22, ry + 4, 4, 1);
      }
      // Rosy cheek blush
      ctx.fillStyle = '#fb7185';
      ctx.fillRect(rx + 28, ry + 7, 4, 2);
      // Cute small bow on top of head
      ctx.fillStyle = '#db2777';
      ctx.fillRect(rx + 20, ry - 4, 3, 3);
      ctx.fillRect(rx + 25, ry - 4, 3, 3);
      ctx.fillStyle = '#be185d';
      ctx.fillRect(rx + 23, ry - 3, 2, 2);
    }
  }
}

/**
 * Draw variant-specific obstacle sprites (cacti, Joker villain, bombs, barricades, bats, Batarangs).
 */
export function drawObstacleSprite(ctx, obs, pal, variant = 'classic') {
  const rx = Math.round(obs.x);
  const ry = Math.round(obs.y);

  // Flying obstacles
  if (obs.type === 'PTERODACTYL') {
    if (variant === 'batman') {
      const grid = obs.animFrame === 0 ? FLYING_BAT_UP : FLYING_BAT_DOWN;
      drawColorGrid(ctx, grid, { K: '#334155', Y: '#f5c518' }, rx, ry + 4, 2);
      return;
    }
    if (variant === 'joker') {
      const grid = obs.animFrame === 0 ? BATARANG_1 : BATARANG_2;
      drawColorGrid(ctx, grid, { K: '#1e293b', Y: '#facc15' }, rx + 4, ry + 8, 3);
      return;
    }
    if (EXTRA_SPRITES[variant] && EXTRA_COLOR_MAPS[variant]) {
      const pack = EXTRA_SPRITES[variant];
      const grid = obs.animFrame === 0 ? pack.fly1 : pack.fly2;
      const scale = 2;
      const gw = grid[0].length * scale;
      const gh = grid.length * scale;
      const ox = rx + Math.round((obs.width - gw) / 2);
      const oy = ry + Math.round((obs.height - gh) / 2);
      drawColorGrid(ctx, grid, EXTRA_COLOR_MAPS[variant], ox, oy, scale);
      return;
    }
    const sprite = obs.animFrame === 0 ? 'pteroUp' : 'pteroDown';
    drawSprite(ctx, sprite, rx, ry, pal.ptero || pal.obs, 2);
    return;
  }

  // Ground obstacles for the 7 new standalone editions (bottom-aligned to ground!)
  if (EXTRA_SPRITES[variant] && EXTRA_COLOR_MAPS[variant]) {
    const pack = EXTRA_SPRITES[variant];
    const bottomY = ry + obs.height;
    for (let i = 0; i < obs.count; i++) {
      const oxBase = rx + i * obs.unitWidth;
      const grid =
        obs.type === 'CACTUS_LARGE'
          ? pack.obsLarge
          : obs.visual === 'barrel' && pack.obsSmallAlt
            ? pack.obsSmallAlt
            : pack.obsSmall;
      const scale = 2;
      const gw = grid[0].length * scale;
      const gh = grid.length * scale;
      const ox = oxBase + Math.round((obs.unitWidth - gw) / 2);
      const oy = bottomY - gh - (obs.type === 'CACTUS_LARGE' ? 0 : 2);
      drawColorGrid(ctx, grid, EXTRA_COLOR_MAPS[variant], ox, oy, scale);
    }
    return;
  }

  // Ground obstacles for Batman: Joker villain, Bomb, or Hazard Barrel
  if (variant === 'batman') {
    for (let i = 0; i < obs.count; i++) {
      const ox = rx + i * obs.unitWidth;
      if (obs.type === 'CACTUS_LARGE') {
        drawColorGrid(ctx, BAT_OBS_JOKER, JOKER_COLORS, ox, ry + 10, 2);
      } else if (obs.visual === 'barrel') {
        drawColorGrid(ctx, BAT_OBS_BARREL, HAZARD_COLORS, ox - 2, ry + 4, 2);
      } else {
        drawColorGrid(ctx, BAT_OBS_BOMB, HAZARD_COLORS, ox - 2, ry + 4, 2);
      }
    }
    return;
  }

  // Ground obstacles for Joker: Police Barricade or Bat-Crate
  if (variant === 'joker') {
    for (let i = 0; i < obs.count; i++) {
      const ox = rx + i * obs.unitWidth;
      if (obs.type === 'CACTUS_LARGE') {
        drawColorGrid(ctx, JOKER_OBS_BATCRATE, HAZARD_COLORS, ox, ry + 16, 2);
      } else {
        drawColorGrid(ctx, JOKER_OBS_BARRICADE, HAZARD_COLORS, ox - 2, ry + 6, 2);
      }
    }
    return;
  }

  // Cacti for Original, Night, Color, Dina
  for (let i = 0; i < obs.count; i++) {
    const ox = rx + i * obs.unitWidth;
    drawSprite(ctx, obs.sprite, ox, ry, pal.obs, 2);
    // Cute tiny desert flower on Dina's cacti
    if (variant === 'dina') {
      ctx.fillStyle = '#f472b6';
      const fx = obs.type === 'CACTUS_LARGE' ? ox + 10 : ox + 6;
      ctx.fillRect(fx, ry - 2, 4, 3);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(fx + 1, ry - 1, 2, 1);
    }
    // Warm sunlight highlight edge on Color version cacti
    if (variant === 'color') {
      ctx.fillStyle = '#4ade80';
      const hx = obs.type === 'CACTUS_LARGE' ? ox + 8 : ox + 6;
      ctx.fillRect(hx, ry + 2, 2, obs.type === 'CACTUS_LARGE' ? 32 : 20);
    }
  }
}

/**
 * Draw authentic crisp bitmap text ("GAME OVER") using an offscreen pixel canvas.
 */
export function drawPixelText(ctx, text, cx, y, color, pixelSize = 2, charGap = 2) {
  const chars = text.toUpperCase().split('');
  const charW = 5;
  const charH = 7;
  const totalCols = chars.length * charW + Math.max(0, chars.length - 1) * charGap;
  const totalW = totalCols * pixelSize;
  const startX = Math.round(cx - totalW / 2);
  const startY = Math.round(y);

  const key = `TEXT:${chars.join('')}:${charGap}\0${color}`;
  let cached = _monoSpriteCache.get(key);
  if (!cached) {
    const off = _getOffscreenContext(totalCols, charH);
    if (off) {
      off.ctx.fillStyle = color;
      let colX = 0;
      for (const ch of chars) {
        const glyph = BITMAP_FONT[ch] || BITMAP_FONT[' '];
        for (let r = 0; r < glyph.length; r++) {
          const row = glyph[r];
          let c = 0;
          while (c < row.length) {
            if (row[c] === '#') {
              const start = c;
              while (c < row.length && row[c] === '#') c++;
              off.ctx.fillRect(colX + start, r, c - start, 1);
            } else {
              c++;
            }
          }
        }
        colX += charW + charGap;
      }
      cached = off.canvas;
      _monoSpriteCache.set(key, cached);
    }
  }

  if (cached) {
    const prevSmooth = ctx.imageSmoothingEnabled;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(cached, startX, startY, totalW, charH * pixelSize);
    ctx.imageSmoothingEnabled = prevSmooth;
    return;
  }

  let curX = startX;
  ctx.fillStyle = color;
  ctx.beginPath();
  for (const ch of chars) {
    const glyph = BITMAP_FONT[ch] || BITMAP_FONT[' '];
    for (let r = 0; r < glyph.length; r++) {
      const row = glyph[r];
      for (let c = 0; c < row.length; c++) {
        if (row[c] === '#') {
          ctx.rect(
            curX + c * pixelSize,
            startY + r * pixelSize,
            pixelSize,
            pixelSize
          );
        }
      }
    }
    curX += (charW + charGap) * pixelSize;
  }
  ctx.fill();
}

export function getSpriteSize(name, pixelScale = 2) {
  const rows = RAW_SPRITES[name];
  if (!rows) return { width: 0, height: 0 };
  return {
    width: rows[0].length * pixelScale,
    height: rows.length * pixelScale,
  };
}

/**
 * Draw the exact authentic Chrome Dino rounded-square restart button icon.
 */
export function drawRestartIcon(ctx, cx, cy, bg, fg) {
  const s = 2;
  const icon = [
    '  ##############  ',
    ' ################ ',
    '##              ##',
    '##              ##',
    '##     #####    ##',
    '##    ### ###   ##',
    '##   ##     ##  ##',
    '##   ##   ####  ##',
    '##   ##    ##   ##',
    '##   ##         ##',
    '##    ###  ##   ##',
    '##     #####    ##',
    '##              ##',
    '##              ##',
    ' ################ ',
    '  ##############  ',
  ];
  const w = icon[0].length * s;
  const h = icon.length * s;
  const x0 = Math.round(cx - w / 2);
  const y0 = Math.round(cy - h / 2);

  ctx.fillStyle = bg;
  ctx.fillRect(x0 + s, y0 + s, w - s * 2, h - s * 2);

  const cached = _getMonoSpriteCanvas(icon, fg);
  if (cached) {
    const prevSmooth = ctx.imageSmoothingEnabled;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(cached, x0, y0, w, h);
    ctx.imageSmoothingEnabled = prevSmooth;
    return;
  }

  ctx.fillStyle = fg;
  ctx.beginPath();
  for (let r = 0; r < icon.length; r++) {
    const row = icon[r];
    let c = 0;
    while (c < row.length) {
      if (row[c] === '#') {
        const start = c;
        while (c < row.length && row[c] === '#') c++;
        ctx.rect(x0 + start * s, y0 + r * s, (c - start) * s, s);
      } else {
        c++;
      }
    }
  }
  ctx.fill();
}

const MOON_BITMAPS = [
  [
    '     ###',
    '   #####',
    '  ####  ',
    ' ####   ',
    ' ###    ',
    ' ###    ',
    ' ###    ',
    ' ####   ',
    '  ####  ',
    '   #####',
    '     ###',
  ],
  [
    '    ####',
    '  ######',
    ' #####  ',
    ' ####   ',
    ' ####   ',
    ' ####   ',
    ' ####   ',
    ' ####   ',
    ' #####  ',
    '  ######',
    '    ####',
  ],
  [
    '    ####',
    '  ######',
    ' #######',
    '########',
    '########',
    '########',
    '########',
    '########',
    ' #######',
    '  ######',
    '    ####',
  ],
  [
    '   ######   ',
    ' ########## ',
    '############',
    '############',
    '############',
    '############',
    '############',
    '############',
    '############',
    ' ########## ',
    '   ######   ',
  ],
  [
    '####    ',
    '######  ',
    '####### ',
    '########',
    '########',
    '########',
    '########',
    '########',
    '####### ',
    '######  ',
    '####    ',
  ],
  [
    '####    ',
    '######  ',
    '  ##### ',
    '   #### ',
    '   #### ',
    '   #### ',
    '   #### ',
    '   #### ',
    '  ##### ',
    '######  ',
    '####    ',
  ],
  [
    '###     ',
    '#####   ',
    '  ####  ',
    '   #### ',
    '    ### ',
    '    ### ',
    '    ### ',
    '   #### ',
    '  ####  ',
    '#####   ',
    '###     ',
  ],
];

const BAT_EMBLEM = [
  ' #  #  # ',
  '#########',
  '### # ###',
  ' #  #  # ',
];

export function drawMoon(ctx, x, y, phase, color, bgColor, opacity, variant = 'classic', accentColor = null) {
  if (opacity <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = opacity;
  const rx = Math.round(x);
  const ry = Math.round(y);
  const s = 2;

  if (variant === 'batman') {
    const full = MOON_BITMAPS[3];
    const cachedMoon = _getMonoSpriteCanvas(full, accentColor || '#f5c518');
    if (cachedMoon) {
      const prevSmooth = ctx.imageSmoothingEnabled;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(cachedMoon, rx - 12, ry - 11, full[0].length * s, full.length * s);
      const cachedBat = _getMonoSpriteCanvas(BAT_EMBLEM, bgColor);
      if (cachedBat) {
        ctx.drawImage(cachedBat, rx - 9, ry - 4, BAT_EMBLEM[0].length * s, BAT_EMBLEM.length * s);
      }
      ctx.imageSmoothingEnabled = prevSmooth;
      ctx.restore();
      return;
    }
    ctx.fillStyle = accentColor || '#f5c518';
    ctx.beginPath();
    for (let r = 0; r < full.length; r++) {
      for (let c = 0; c < full[r].length; c++) {
        if (full[r][c] === '#') {
          ctx.rect(rx - 12 + c * s, ry - 11 + r * s, s, s);
        }
      }
    }
    ctx.fill();
    ctx.fillStyle = bgColor;
    ctx.beginPath();
    for (let r = 0; r < BAT_EMBLEM.length; r++) {
      for (let c = 0; c < BAT_EMBLEM[r].length; c++) {
        if (BAT_EMBLEM[r][c] === '#') {
          ctx.rect(rx - 9 + c * s, ry - 4 + r * s, s, s);
        }
      }
    }
    ctx.fill();
    ctx.restore();
    return;
  }

  const bmp = MOON_BITMAPS[Math.abs(phase) % MOON_BITMAPS.length];
  const ox = rx - Math.round((bmp[0].length * s) / 2);
  const oy = ry - Math.round((bmp.length * s) / 2);
  const cachedMoon = _getMonoSpriteCanvas(bmp, color);
  if (cachedMoon) {
    const prevSmooth = ctx.imageSmoothingEnabled;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(cachedMoon, ox, oy, bmp[0].length * s, bmp.length * s);
    ctx.imageSmoothingEnabled = prevSmooth;
  } else {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let r = 0; r < bmp.length; r++) {
      const row = bmp[r];
      let c = 0;
      while (c < row.length) {
        if (row[c] === '#') {
          const start = c;
          while (c < row.length && row[c] === '#') c++;
          ctx.rect(ox + start * s, oy + r * s, (c - start) * s, s);
        } else {
          c++;
        }
      }
    }
    ctx.fill();
  }

  if (variant === 'joker' && accentColor) {
    ctx.fillStyle = accentColor;
    ctx.fillRect(rx - 4, ry + 2, 8, 2);
    ctx.fillRect(rx - 6, ry, 2, 2);
    ctx.fillRect(rx + 4, ry, 2, 2);
  }
  ctx.restore();
}

export function drawStar(ctx, x, y, frame, color, opacity) {
  if (opacity <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.fillStyle = color;
  const rx = Math.round(x);
  const ry = Math.round(y);
  const f = frame % 3;
  if (f === 0) {
    ctx.fillRect(rx, ry - 2, 2, 2);
    ctx.fillRect(rx - 2, ry, 2, 2);
    ctx.fillRect(rx + 2, ry, 2, 2);
    ctx.fillRect(rx, ry + 2, 2, 2);
  } else if (f === 1) {
    ctx.fillRect(rx, ry - 4, 2, 10);
    ctx.fillRect(rx - 4, ry, 10, 2);
  } else {
    ctx.fillRect(rx, ry, 2, 2);
    ctx.fillRect(rx, ry - 2, 2, 2);
    ctx.fillRect(rx - 2, ry, 2, 2);
    ctx.fillRect(rx + 2, ry, 2, 2);
    ctx.fillRect(rx, ry + 2, 2, 2);
  }
  ctx.restore();
}

const SKYLINE_PATTERN = [
  { w: 28, h: 24 },
  { w: 18, h: 42 },
  { w: 24, h: 30 },
  { w: 16, h: 52, spire: true },
  { w: 30, h: 22 },
  { w: 22, h: 38 },
  { w: 26, h: 28 },
  { w: 18, h: 46 },
  { w: 34, h: 20 },
  { w: 20, h: 36, spire: true },
  { w: 28, h: 26 },
  { w: 16, h: 44 },
];

export function drawGothamSkyline(ctx, groundY, offset, color, windowColor, opacity = 0.35) {
  ctx.save();
  ctx.globalAlpha = opacity;
  const cycleW = SKYLINE_PATTERN.reduce((acc, b) => acc + b.w + 4, 0);
  const startOffset = ((offset % cycleW) + cycleW) % cycleW;
  let x = -startOffset;

  while (x < 640) {
    for (const b of SKYLINE_PATTERN) {
      if (x + b.w > -10 && x < 620) {
        const bx = Math.round(x);
        const by = Math.round(groundY - b.h);
        ctx.fillStyle = color;
        ctx.fillRect(bx, by, b.w, b.h);
        if (b.spire) {
          ctx.fillRect(bx + Math.floor(b.w / 2) - 1, by - 10, 2, 10);
        }
        if (windowColor) {
          ctx.fillStyle = windowColor;
          for (let wy = by + 6; wy < groundY - 8; wy += 8) {
            for (let wx = bx + 4; wx < bx + b.w - 4; wx += 6) {
              if ((wx + wy) % 4 === 0) {
                ctx.fillRect(wx, wy, 2, 2);
              }
            }
          }
        }
      }
      x += b.w + 4;
    }
  }
  ctx.restore();
}

/**
 * Draw Gotham asphalt road with dashed lane stripe (for Batman & Joker games).
 */
export function drawAsphaltRoad(ctx, groundY, offset, width, roadColor, dashColor, edgeColor) {
  ctx.fillStyle = roadColor;
  ctx.fillRect(0, groundY, width, 10);
  ctx.fillStyle = edgeColor;
  ctx.fillRect(0, groundY, width, 1.5);
  ctx.fillRect(0, groundY + 9, width, 1.5);
  // Scrolling white/light dashed lane markings
  ctx.fillStyle = dashColor;
  const dashStep = 28;
  const startX = -((offset % dashStep) + dashStep) % dashStep;
  for (let x = startX; x < width + dashStep; x += dashStep) {
    ctx.fillRect(Math.round(x), groundY + 4, 14, 2);
  }
}
