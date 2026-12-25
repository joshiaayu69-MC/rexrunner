/**
 * Handcrafted multi-color pixel-art sprites & parallax world renderers
 * for the 7 additional standalone editions:
 *   - naruto    (Konoha Shinobi running in classic lean-forward ninja pose)
 *   - squidgame (#456 teal tracksuit runner vs. Pink Guards & coffin boxes)
 *   - wednesday (Gothic braided runner vs. tombstones, Thing & ravens)
 *   - godzilla  (Kaiju with glowing cyan atomic dorsal fins vs. tanks & jets)
 *   - halloween (Masked dark spirit with lantern vs. pumpkins & cauldrons)
 *   - santa     (Jolly Santa with gift sack vs. chimneys, trees & reindeer)
 *   - mario     (Red-capped pixel plumber vs. warp pipes, mushrooms & blocks)
 *
 * Every grid stays strictly rectangular and integer-pixel aligned so Canvas 2D
 * draws razor-sharp nearest-neighbor sprites at any devicePixelRatio.
 */

export const EXTRA_COLOR_MAPS = {
  naruto: {
    Y: '#facc15', // spiky golden hair
    L: '#fde047', // bright hair highlight
    B: '#1d4ed8', // Konoha headband cloth
    S: '#cbd5e1', // steel headband plate
    P: '#f6c29b', // skin
    O: '#f97316', // iconic orange jumpsuit
    D: '#c2410c', // deep orange shade
    N: '#1e293b', // navy collar / boots / sandals
    W: '#f8fafc', // white highlight / bandage / eye
    C: '#38bdf8', // blue chakra glow
    R: '#dc2626', // explosive tag / crow eye crimson
    K: '#0f172a', // crisp dark outline
  },
  squidgame: {
    H: '#1f2937', // messy dark hair
    P: '#f3c19e', // skin
    T: '#0f766e', // teal #456 tracksuit
    L: '#14b8a6', // tracksuit highlight
    D: '#115e59', // tracksuit dark shade
    W: '#f8fafc', // crisp white stripe / sneakers / mask shape
    M: '#e11d64', // iconic hot-pink guard suit
    R: '#be123c', // deep pink shade
    K: '#111827', // guard mask / outline / coffin box
    Y: '#facc15', // dalgona gold
  },
  wednesday: {
    B: '#0f172a', // jet-black hair & dress
    K: '#1e293b', // charcoal gothic fold
    G: '#475569', // slate highlight
    P: '#f1e5dd', // pale gothic skin
    W: '#f8fafc', // crisp white collar & cuffs
    E: '#09090b', // dark eyes
    V: '#6d28d9', // subtle Nevermore violet accent
    L: '#a78bfa', // soft moonlight violet
  },
  godzilla: {
    D: '#1a2e22', // deep kaiju shadow
    G: '#2f5d3a', // iconic Godzilla dark moss-green
    L: '#4d8254', // lighter scale highlight
    B: '#65a30d', // belly highlight edge
    C: '#22d3ee', // glowing atomic cyan dorsal plates
    A: '#a5f3fc', // blazing atomic core
    R: '#ef4444', // fierce crimson eye
    W: '#f8fafc', // razor teeth / claws
    K: '#0f172a', // crisp outline
    O: '#f97316', // explosion spark
    Y: '#facc15', // muzzle flash / windows
    M: '#475569', // tank steel
    S: '#334155', // dark tank steel
  },
  halloween: {
    K: '#0d0d14', // dark spirit cloak
    G: '#2a2438', // soft plum shadow highlight
    W: '#f1f5f9', // pale spirit mask
    V: '#7c3aed', // violet mask mark / spooky glow
    L: '#c4b5fd', // ghost lavender shimmer
    O: '#f97316', // jack-o'-lantern orange
    D: '#c2410c', // deep pumpkin ridge
    Y: '#facc15', // glowing pumpkin eye/smile
    E: '#22c55e', // bubbling potion green
    T: '#64748b', // tombstone grey
    S: '#94a3b8', // tombstone highlight
  },
  santa: {
    R: '#dc2626', // bright Santa crimson
    D: '#991b1b', // crimson shading
    W: '#f8fafc', // fluffy white beard / fur trim / snow
    S: '#cbd5e1', // snow shading
    P: '#f4c095', // rosy face
    K: '#1e293b', // boots / belt / eyes
    Y: '#facc15', // gold buckle / star ornament
    G: '#15803d', // green gift sack / pine tree
    L: '#22c55e', // bright pine needle highlight
    B: '#38bdf8', // gift ribbon / snowman scarf
    O: '#f97316', // snowman carrot nose
    N: '#78350f', // chimney brick / trunk
  },
  mario: {
    R: '#e11d48', // bright hero red cap & shirt
    D: '#9f1239', // deep red shadow
    B: '#2563eb', // classic blue overalls
    L: '#3b82f6', // bright denim highlight
    P: '#f4c095', // warm skin
    N: '#78350f', // brown hair / mustache / boots
    Y: '#facc15', // golden buttons / coin block
    O: '#d97706', // amber coin block shade
    W: '#f8fafc', // crisp white gloves / eyes
    G: '#16a34a', // warp pipe green
    E: '#4ade80', // bright pipe highlight
    K: '#111827', // crisp outline
    T: '#92400e', // mushroom enemy cap
    C: '#fde68a', // cream stem
  },
};

export const EXTRA_SPRITES = {
  // =========================================================================
  // 1. NARUTO — Classic lean-forward ninja run with trailing headband & kunai
  // =========================================================================
  naruto: {
    idle: [
      '       YL YL Y        ',
      '      YYYYLLYYL       ',
      '      BBBBSSSBB       ',
      '     KPPPPPPPK        ',
      '     KPKPPKPPK        ',
      '      KPPPPPK         ',
      '      NNONNON         ',
      '     OODONODDO        ',
      '     OODONODDO        ',
      '    PPOOONNOOPP       ',
      '    PP OOOOO PP       ',
      '       OODDO          ',
      '       ONNNO          ',
      '      OO   OO         ',
      '      OO   OO         ',
      '      OD   DO         ',
      '      WW   WW         ',
      '      NN   NN         ',
      '      NN   NN         ',
      '      NN   NN         ',
      '     NNN   NNN        ',
      '                      ',
      '                      ',
    ],
    run1: [
      '            YL YL     ',
      '           YYYYLLYY   ',
      '  BB      BBBBSSSBB   ',
      ' BBBB    KPPPPPPPK    ',
      'BB        KPKPPKPK    ',
      '          KPPPPPK     ',
      '        NNONNON       ',
      '      OOODONODDO      ',
      '    OOODDOODDOO       ',
      '  PPOO OOOOO          ',
      '  PP  OOODDO          ',
      '      OONNNO          ',
      '     OOO  OOO         ',
      '    OO     OOO        ',
      '   OO       DO        ',
      '  WW         WW       ',
      '  NN         NN       ',
      ' NNN         NNN      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    run2: [
      '            YL YL     ',
      '           YYYYLLYY   ',
      '   B      BBBBSSSBB   ',
      '  BBB    KPPPPPPPK    ',
      'BBBB      KPKPPKPK    ',
      '          KPPPPPK     ',
      '        NNONNON       ',
      '      OOODONODDO      ',
      '     OODDOODDOO       ',
      '   PPOO OOOO          ',
      '   PP  OODDO          ',
      '       ONNNO          ',
      '       OO OO          ',
      '      OO   OO         ',
      '      DO   OO         ',
      '      WW    WW        ',
      '     NN     NNN       ',
      '     NNN    NN        ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    crash: [
      '       YL YL          ',
      '      YYYYLLYY        ',
      '   BB BBBBSSSBB       ',
      '  BB KPWPPPWPK        ',
      '     KPPWPPPK         ',
      '      NNONNON         ',
      '   PPOODONODDOPP      ',
      '    OOODONODDO        ',
      '      OOODDOO         ',
      '       ONNNO          ',
      '     OOO   OOO        ',
      '    DO      DO        ',
      '   NN        NN       ',
      '  NNN        NNN      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    duck1: [
      '                      ',
      '  BB       YL YL      ',
      ' BBBB     YYYYLLYY    ',
      '          BBBBSSSBB   ',
      '       NNKPPPPPPPK    ',
      '    OOOODDKPPPPPK     ',
      '  PPOOODDOOODDO       ',
      '     OOOOOOONNO       ',
      '    OO     OOO        ',
      '   WW       WW        ',
      '   NN      NNN        ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    duck2: [
      '                      ',
      '   BB      YL YL      ',
      '  BBB     YYYYLLYY    ',
      ' BBBB     BBBBSSSBB   ',
      '       NNKPPPPPPPK    ',
      '     OOODDKPPPPPK     ',
      '   PPOOODDOODDO       ',
      '     OOOOOONNNO       ',
      '     OO     OO        ',
      '    WW     WW         ',
      '    NN    NNN         ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    obsSmall: [
      '     KK     ',
      '    KSSK    ',
      ' K  KSSK  K ',
      'KSKKSSSSKKSK',
      ' KSSSSSSSSK ',
      '  KSSKKSSK  ',
      '  KSSKKSSK  ',
      ' KSSSSSSSSK ',
      'KSKKSSSSKKSK',
      ' K  KSSK  K ',
      '    KSSK    ',
      '     KK     ',
    ],
    obsSmallAlt: [
      '     W      ',
      '    WSW     ',
      '    WSW     ',
      '   KSSSK    ',
      '   KDDDK    ',
      '   KOOOK    ',
      '  KKOOOKK   ',
      '  KKDDDK    ',
      '   KOOOK    ',
      '   KDDDK    ',
      '   KOOOK    ',
      '  KKKKKKK   ',
    ],
    obsLarge: [
      '    RRRR    ',
      '  KKOOOOOK  ',
      '  KODDDDOK  ',
      '  KOWWWWOK  ',
      '  KOWRRWOK  ',
      '  KOWWWWOK  ',
      '  KODDDDOK  ',
      '  KOOOOOOK  ',
      '  KODDDDOK  ',
      '  KOOOOOOK  ',
      '  KODDDDOK  ',
      '  KOOOOOOK  ',
      '  KKKKKKKK  ',
      ' KKKKKKKKKK ',
    ],
    fly1: [
      'KK                KK',
      'KKK              KKK',
      'KKKKK          KKKKK',
      'KKKKKKK  KK  KKKKKKK',
      '  KKKKKKRKKRKKKKKK  ',
      '    KKKKKKKKKKKK    ',
      '       KKKKKK       ',
      '         KK         ',
    ],
    fly2: [
      '         KK         ',
      '       KKRRKK       ',
      '    KKKKKKKKKKKK    ',
      '  KKKKKKKKKKKKKKKK  ',
      'KKKKKKK  KK  KKKKKKK',
      'KKKKK          KKKKK',
      'KKK              KKK',
      'KK                KK',
    ],
  },

  // =========================================================================
  // 2. SQUID GAME — #456 teal tracksuit player vs. Pink Guards & coffin boxes
  // =========================================================================
  squidgame: {
    idle: [
      '        HHHHHH        ',
      '       HHHHHHHH       ',
      '       HPPPPPP        ',
      '       HPKPPKP        ',
      '       PPPPPPP        ',
      '        PPPPP         ',
      '       WTTTTTW        ',
      '      WTWTTTWWT       ',
      '      WTWLLLWWT       ',
      '      WTWTTTWWP       ',
      '      PTTTTTTTP       ',
      '      WTTTTTTTW       ',
      '       DDDDDDD        ',
      '       WTT TTW        ',
      '       WTT TTW        ',
      '       WTT TTW        ',
      '       WDD DDW        ',
      '       WTT TTW        ',
      '       WWW WWW        ',
      '       WWW WWW        ',
      '      WWWW WWWW       ',
      '                      ',
      '                      ',
    ],
    run1: [
      '        HHHHHH        ',
      '       HHHHHHHH       ',
      '       HPPPPPP        ',
      '       HPKPPKP        ',
      '       PPPPPPP        ',
      '        PPPPP         ',
      '       WTTTTTW        ',
      '     WTTWLLLWTTW      ',
      '    PTTTWTWTWTTTP     ',
      '    P  WTTTTTW  P     ',
      '       DDDDDDD        ',
      '      WTT   TTW       ',
      '     WTT     TTW      ',
      '    WTT       TTW     ',
      '   WDD         DDW    ',
      '   WWW         WWW    ',
      '  WWWW         WWWW   ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    run2: [
      '        HHHHHH        ',
      '       HHHHHHHH       ',
      '       HPPPPPP        ',
      '       HPKPPKP        ',
      '       PPPPPPP        ',
      '        PPPPP         ',
      '       WTTTTTW        ',
      '      WTWLLLWWT       ',
      '     PWTWTTTWTTW      ',
      '      P WTTTTTP       ',
      '       DDDDDDD        ',
      '        TT TT         ',
      '       WTT TTW        ',
      '       WDD  TTW       ',
      '       WWW  WWW       ',
      '      WWWW   WWW      ',
      '      WWW    WWWW     ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    crash: [
      '      HHHHHH          ',
      '     HHHHHHHH         ',
      '     HPPWPPWP         ',
      '     HWWPPWWP         ',
      '      PPPPPP          ',
      '    P WTTTTTW P       ',
      '     WTWLLLWWT        ',
      '      WTTTTTW         ',
      '      DDDDDDD         ',
      '     WTT   TTW        ',
      '    WDD     DDW       ',
      '   WWWW     WWWW      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    duck1: [
      '                      ',
      '          HHHHHH      ',
      '         HHHHHHHH     ',
      '     WTTTHPPPPPP      ',
      '   PWTTTTWLLLWPP      ',
      '    WTTTTTTTTTW       ',
      '     WDDDDDDDD        ',
      '    WTT    WTT        ',
      '   WWWW    WWWW       ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    duck2: [
      '                      ',
      '          HHHHHH      ',
      '         HHHHHHHH     ',
      '      TTTHPPPPPP      ',
      '    PWTTTWLLLWPP      ',
      '     WTTTTTTTTTW      ',
      '      WDDDDDDDD       ',
      '     WTT   WTT        ',
      '     WWWW  WWWW       ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    // Pink Guard (triangle mask)
    obsLarge: [
      '    MMMMMM    ',
      '   MMKKKKMM   ',
      '   MKWWWWKM   ',
      '   MKWKKWKM   ',
      '   MKWKKWKM   ',
      '   MKWWWWKM   ',
      '   MMKKKKMM   ',
      '  MMMMMMMMMM  ',
      '  MMKMMMMKMM  ',
      '  MMKKKKKKMM  ',
      '  MMMMMMMMMM  ',
      '  RRR    RRR  ',
      '  KKK    KKK  ',
      ' KKKK    KKKK ',
    ],
    // Black coffin box with hot-pink ribbon bow
    obsSmall: [
      '  MM  MM  ',
      '  MMMMMM  ',
      ' KKKKKKKKK',
      ' KKKKMMKKK',
      ' KMMMMMMMM',
      ' KKKKMMKKK',
      ' KKKKMMKKK',
      ' KKKKMMKKK',
      ' KKKKMMKKK',
      ' KKKKKKKKK',
      ' KKKKKKKKK',
    ],
    // Stacked Dalgona gold tins
    obsSmallAlt: [
      '  YYYYYY  ',
      ' YYYYYYYY ',
      ' YKKWWKKY ',
      ' YYYWWYYY ',
      '  YYYYYY  ',
      ' KYYYYYYK ',
      ' YYYYYYYY ',
      ' YKKWWKKY ',
      ' YYYWWYYY ',
      '  YYYYYY  ',
      '  KKKKKK  ',
    ],
    fly1: [
      '  KK    KK  ',
      '   KK  KK   ',
      '  KKKKKKKK  ',
      ' KKMWWWWKKK ',
      '  KKKKKKKK  ',
      '   R    R   ',
    ],
    fly2: [
      ' KK      KK ',
      '   KK  KK   ',
      '  KKKKKKKK  ',
      ' KKMKKKKMKK ',
      '  KKKKKKKK  ',
      '   W    W   ',
    ],
  },

  // =========================================================================
  // 3. WEDNESDAY — Gothic braids, white collar dress, Thing & midnight ravens
  // =========================================================================
  wednesday: {
    idle: [
      '       BBBBBBBB       ',
      '      BBBBBBBBBB      ',
      '      BBPPPPPPBB      ',
      '      BPEPPPEPPB      ',
      '      BBPPPPPPBB      ',
      '     BBBPPPPPPBBB     ',
      '     BB WWBBWW BB     ',
      '     BB BBBBBB BB     ',
      '     BK BBBBBB KB     ',
      '      BBBBBBBBBB      ',
      '      P BBBBBB P      ',
      '       BBBBBBBB       ',
      '      BBBBBBBBBB      ',
      '      BBKBBBBKBB      ',
      '     BBBBBBBBBBBB     ',
      '     BKKBBBBBBKKB     ',
      '     BBBBBBBBBBBB     ',
      '       PPP  PPP       ',
      '       BBB  BBB       ',
      '       BBB  BBB       ',
      '      BBBB  BBBB      ',
      '                      ',
      '                      ',
    ],
    run1: [
      '       BBBBBBBB       ',
      '      BBBBBBBBBB      ',
      '      BBPPPPPPBB      ',
      '      BPEPPPEPPB      ',
      '      BBPPPPPPBB      ',
      '    BBBBPPPPPPBBB     ',
      '   BB   WWBBWW  BB    ',
      '       BBBBBBBB       ',
      '      BBBBBBBBBB      ',
      '     P BBBBBB P       ',
      '      BBBBBBBBBB      ',
      '     BBKBBBBBBKBB     ',
      '    BBBBBBBBBBBBBB    ',
      '     PP        PP     ',
      '    BBB        BBB    ',
      '   BBBB        BBBB   ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    run2: [
      '       BBBBBBBB       ',
      '      BBBBBBBBBB      ',
      '      BBPPPPPPBB      ',
      '      BPEPPPEPPB      ',
      '      BBPPPPPPBB      ',
      '    BBBBPPPPPPBBB     ',
      '    BB  WWBBWW  BB    ',
      '       BBBBBBBB       ',
      '      BBBBBBBBBB      ',
      '      P BBBBBB P      ',
      '      BBBBBBBBBB      ',
      '     BBBBBBBBBBBB     ',
      '     BBKBBBBBBKBB     ',
      '      PP     PP       ',
      '      BBB   BBB       ',
      '     BBBB    BBB      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    crash: [
      '      BBBBBBBB        ',
      '     BBBBBBBBBB       ',
      '     BBPWPWPWBB       ',
      '     BBPPPPPPBB       ',
      '    BBB WWBBWW BBB    ',
      '      BBBBBBBBBB      ',
      '     P BBBBBB P       ',
      '     BBBBBBBBBB       ',
      '    BBBBBBBBBBBB      ',
      '    BB  PP  PP BB     ',
      '       BBBB BBBB      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    duck1: [
      '                      ',
      '         BBBBBBBB     ',
      '     BBBBBBBBBBBBBB   ',
      '   BBB  BBPPPPPPBB    ',
      '      BBBBWWBBWWB     ',
      '     BBBBBBBBBBBB     ',
      '    BBKBBBBBBBBKBB    ',
      '    PP        PP      ',
      '   BBBB      BBBB     ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    duck2: [
      '                      ',
      '         BBBBBBBB     ',
      '      BBBBBBBBBBBBB   ',
      '    BBB BBPPPPPPBB    ',
      '      BBBBWWBBWWB     ',
      '     BBBBBBBBBBBB     ',
      '     BBKBBBBBBKBB     ',
      '      PP    PP        ',
      '     BBBB   BBBB      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    // Crawling "Thing" hand!
    obsSmall: [
      '  P  P  P  ',
      '  P  P  P  ',
      '  P PP PP  ',
      ' PPPPPPPPP ',
      'PPPPPPKPPP ',
      ' PPPPPPPPP ',
      '  PPPPPPP  ',
      '   PPPPP   ',
      '  PPP PPP  ',
      ' PP     PP ',
    ],
    // Ornate Gothic Tombstone
    obsLarge: [
      '    GGGGGG    ',
      '  GGKKKKKKGG  ',
      ' GKKWWWWWWKKG ',
      ' GKKKKWWKKKKG ',
      ' GKKWWWWWWKKG ',
      ' GKKKKWWKKKKG ',
      ' GKKKKKKKKKKG ',
      ' GKKKKKKKKKKG ',
      ' GKKVVKKVVKKG ',
      ' GKKKKKKKKKKG ',
      ' GKKKKKKKKKKG ',
      ' GKKKKKKKKKKG ',
      'GGGGGGGGGGGGGG',
      'KKKKKKKKKKKKKK',
    ],
    obsSmallAlt: [
      '   K  K  K   ',
      '   K  K  K   ',
      '  KKK K KKK  ',
      '   K  K  K   ',
      ' KKKKKKKKKKK ',
      '   K  K  K   ',
      '   K  K  K   ',
      ' KKKKKKKKKKK ',
      '   K  K  K   ',
      '   K  K  K   ',
      '  KKKKKKKKK  ',
    ],
    // Midnight Raven
    fly1: [
      'BB                BB',
      'BBB              BBB',
      'BBBBK          KBBBB',
      'BBBBBKK  BB  KKBBBBB',
      '  BBBBBBBLLBBBBBBB  ',
      '    BBBBBBBBBBBB    ',
      '       BBLLBB       ',
      '         BB         ',
    ],
    fly2: [
      '         BB         ',
      '       BBLLBB       ',
      '    BBBBBBBBBBBB    ',
      '  BBBBBBBBBBBBBBBB  ',
      'BBBBBKK  BB  KKBBBBB',
      'BBBBK          KBBBB',
      'BBB              BBB',
      'BB                BB',
    ],
  },

  // =========================================================================
  // 4. GODZILLA — Towering kaiju with glowing cyan atomic dorsal spikes!
  // =========================================================================
  godzilla: {
    idle: [
      '           GGGGGGGG   ',
      '          GRGGGGGGG   ',
      '          GGGGGGGGGG  ',
      '         CGGGGGWWWW   ',
      '       CA GGGGGG      ',
      '      CCAGGGGGWWWW    ',
      '      CCAGGGGGGG      ',
      '     CCAGGGGGGGWW     ',
      '    CCAGGGGGGGG       ',
      '   CCAGGGGGGGGGG      ',
      '   CAGGGGGGGGGLL      ',
      '  CCGGGGGGGGGGLLW     ',
      ' GGGGGGGGGGGGGLL      ',
      'GGGGGGGGGGGGGGLL      ',
      ' GGGGGGGGGGGGGGG      ',
      '  GGGGGGGGGGGGG       ',
      '   DDGGGGGGGGGG       ',
      '    GGGGG  GGGG       ',
      '    GGGGG  GGGG       ',
      '    DDDDD  DDDD       ',
      '    WWWWW  WWWWW      ',
      '                      ',
      '                      ',
    ],
    run1: [
      '           GGGGGGGG   ',
      '          GRGGGGGGG   ',
      '          GGGGGGGGGG  ',
      '         CGGGGGWWWW   ',
      '       CA GGGGGG      ',
      '      CCAGGGGGWWWW    ',
      '      CCAGGGGGGG      ',
      '     CCAGGGGGGGWW     ',
      '    CCAGGGGGGGG       ',
      '   CCAGGGGGGGGGG      ',
      '   CAGGGGGGGGGLL      ',
      '  CCGGGGGGGGGGLLW     ',
      ' GGGGGGGGGGGGGLL      ',
      'GGGGGGGGGGGGGGLL      ',
      ' GGGGGGGGGGGGGGG      ',
      '  GGGGGGGGGGGGG       ',
      '   GGGGG   GGGG       ',
      '  GGGG     GGGGG      ',
      '  DDDD      DDDD      ',
      '  WWWWW     WWWW      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    run2: [
      '           GGGGGGGG   ',
      '          GRGGGGGGG   ',
      '          GGGGGGGGGG  ',
      '         CGGGGGWWWW   ',
      '       CA GGGGGG      ',
      '      CCAGGGGGWWWW    ',
      '      CCAGGGGGGG      ',
      '     CCAGGGGGGGWW     ',
      '    CCAGGGGGGGG       ',
      '   CCAGGGGGGGGGG      ',
      '   CAGGGGGGGGGLL      ',
      '  CCGGGGGGGGGGLLW     ',
      ' GGGGGGGGGGGGGLL      ',
      'GGGGGGGGGGGGGGLL      ',
      ' GGGGGGGGGGGGGGG      ',
      '  GGGGGGGGGGGGG       ',
      '    GGGG  GGGGG       ',
      '    DDDD   GGGG       ',
      '    WWWWW  DDDD       ',
      '           WWWWW      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    crash: [
      '           GGGGGGGG   ',
      '          GWWGGGGGG   ',
      '          GWGGGGGGGG  ',
      '         CGGGGGWWWW   ',
      '       CA GGGGGG      ',
      '      CCAGGGGGWWWW    ',
      '      CAAGGGGGGG      ',
      '     CCAGGGGGGGWW     ',
      '    CCAGGGGGGGG       ',
      '   CCAGGGGGGGGGG      ',
      '   CAGGGGGGGGGLL      ',
      '  CCGGGGGGGGGGLLW     ',
      ' GGGGGGGGGGGGGLL      ',
      'GGGGGGGGGGGGGGLL      ',
      ' GGGGGGGGGGGGGGG      ',
      '  GGGGGGGGGGGGG       ',
      '   GGGG    GGGG       ',
      '   DDDD    DDDD       ',
      '   WWWW    WWWW       ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    duck1: [
      '                      ',
      '        CC    GGGGGG  ',
      '     CCAAAAGGRGGGGGGG ',
      '   CCAGGGGGGGGGGGWWWW ',
      '  CCGGGGGGGGGGGGG     ',
      ' GGGGGGGGGGGGGGGWW    ',
      'GGGGGGGGGGGGGGGGLL    ',
      '  GGGGGGGGGGGGGLL     ',
      '   GGGG    GGGG       ',
      '   DDDD    DDDD       ',
      '   WWWW    WWWW       ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    duck2: [
      '                      ',
      '       CC     GGGGGG  ',
      '    CCAAAAGGRGGGGGGGG ',
      '  CCAGGGGGGGGGGGGWWWW ',
      ' CCGGGGGGGGGGGGGG     ',
      'GGGGGGGGGGGGGGGGWW    ',
      ' GGGGGGGGGGGGGGGLL    ',
      '  GGGGGGGGGGGGGLL     ',
      '    GGGG   GGGG       ',
      '    DDDD   DDDD       ',
      '    WWWW   WWWW       ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    // Military Tank
    obsSmall: [
      '      MM      ',
      '    MMMMMM    ',
      'OOMMMMMMMMMM  ',
      '  MMMMMMMMMM  ',
      ' KSSSSSSSSSSK ',
      'KSMMMMMMMMMMSK',
      'KSMKMKKMKMKMSK',
      ' KKKKKKKKKKKK ',
    ],
    // Burning Tokyo Skyscraper
    obsLarge: [
      '     O        ',
      '    OYO       ',
      '   MMMMMM     ',
      '  MMYYMMYM    ',
      '  MMMMMMMM    ',
      '  MYMMMMYM    ',
      '  MMMMMMMM    ',
      '  MMYYMMYM    ',
      '  MMMMMMMM    ',
      '  MYMMYYMM    ',
      '  MMMMMMMM    ',
      '  MMYYMMYM    ',
      ' SSSSSSSSSS   ',
      ' KKKKKKKKKK   ',
    ],
    // Tokyo Hazard Tower
    obsSmallAlt: [
      '     R      ',
      '    MMM     ',
      '   MMYMM    ',
      '   MMMMM    ',
      '   MYMYM    ',
      '  MMMMMMM   ',
      '  MYYYYYM   ',
      '  MMMMMMM   ',
      '  SSSSSSS   ',
      '  KKKKKKK   ',
    ],
    // Fighter Jet
    fly1: [
      '      MM            ',
      '    MMMM            ',
      'OOMMMMMMMMMMMMMMMMW ',
      '  SSSSSSSSSSSSSSSS  ',
      '     MMMM           ',
      '      MM            ',
    ],
    fly2: [
      '      SS            ',
      '    MMMM            ',
      'YOMMMMMMMMMMMMMMMMW ',
      '  SSSSSSSSSSSSSSSS  ',
      '     MMMM           ',
      '                    ',
    ],
  },

  // =========================================================================
  // 5. HALLOWEEN — Masked dark spirit with glowing jack-o'-lantern lantern!
  // =========================================================================
  halloween: {
    idle: [
      '        WWWWWW        ',
      '       WWWWWWWW       ',
      '       WKWWWWKW       ',
      '       WVVWWVVW       ',
      '       WWKKKKWW       ',
      '        WWWWWW        ',
      '       KKKKKKKK       ',
      '      KKGKKKKGKK      ',
      '      KKKKKKKKKK  OO  ',
      '      KKKKKKKKKK OYOY ',
      '      KKKKKKKKKK OOOO ',
      '      KKKKKKKKKK OYOO ',
      '      KKGKKKKGKK  OO  ',
      '      KKKKKKKKKK      ',
      '      KKKKKKKKKK      ',
      '      KKKKKKKKKK      ',
      '      KKKLLLLKKK      ',
      '     KKKKKKKKKKKK     ',
      '     KKGKKKKKKGKK     ',
      '      KK  KK  KK      ',
      '     LL   LL   LL     ',
      '                      ',
      '                      ',
    ],
    run1: [
      '        WWWWWW        ',
      '       WWWWWWWW       ',
      '       WKWWWWKW       ',
      '       WVVWWVVW       ',
      '       WWKKKKWW       ',
      '        WWWWWW        ',
      '      KKKKKKKKK       ',
      '     KKGKKKKGKKK  OO  ',
      '    KKKKKKKKKKKK OYOY ',
      '   KKKKKKKKKKKK  OOOO ',
      '    KKKKKKKKKKK  OYOO ',
      '    KKKKKKKKKK    OO  ',
      '   KKKKKKKKKKK        ',
      '   KKGKKKKGKKK        ',
      '  KKKKKKKKKKKK        ',
      '  KK  KKK  KK         ',
      ' LL    LL   LL        ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    run2: [
      '        WWWWWW        ',
      '       WWWWWWWW       ',
      '       WKWWWWKW       ',
      '       WVVWWVVW       ',
      '       WWKKKKWW       ',
      '        WWWWWW        ',
      '       KKKKKKKK       ',
      '      KKGKKKKGKK      ',
      '     KKKKKKKKKKK  OO  ',
      '     KKKKKKKKKKK OYOY ',
      '    KKKKKKKKKKKK OOOO ',
      '    KKKKKKKKKKKK OYOO ',
      '     KKKKKKKKKK   OO  ',
      '     KKGKKKKGKK       ',
      '     KKKKKKKKKK       ',
      '      KKK  KKK        ',
      '      LL    LL        ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    crash: [
      '      WWWWWW          ',
      '     WWWWWWWW         ',
      '     WVWWWWVW         ',
      '     WWKKKKWW         ',
      '    KKKKKKKKKK  OO    ',
      '   KKGKKKKKKGKKOYOY   ',
      '   KKKKKKKKKKKKOOOO   ',
      '    KKKKKKKKKK  OO    ',
      '   KKKLLKKLLKKK       ',
      '   KK  KK  KK         ',
      '  LL    LL            ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    duck1: [
      '                      ',
      '         WWWWWW       ',
      '     KKKKWWWWWWWW     ',
      '   KKGKKKWKWWWWKW OO  ',
      '  KKKKKKKKWWKKWW OYOY ',
      '  KKKKKKKKKKKKKK OOOO ',
      '   KKGKKKKGKKKKK  OO  ',
      '   KK  KKK  KK        ',
      '  LL   LL   LL        ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    duck2: [
      '                      ',
      '         WWWWWW       ',
      '      KKKWWWWWWWW     ',
      '    KKGKKWKWWWWKW OO  ',
      '   KKKKKKKWWKKWW OYOY ',
      '   KKKKKKKKKKKKK OOOO ',
      '    KKGKKKKGKKKK  OO  ',
      '    KK  KKK  KK       ',
      '    LL  LL   LL       ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    // Glowing Jack-o'-lantern
    obsSmall: [
      '     EE     ',
      '    EEEE    ',
      '  OODDDDOO  ',
      ' OOOOOOOOOO ',
      ' OOYOYYOYOO ',
      ' OOOODDOOOO ',
      ' OYOOOOOOYO ',
      ' OOYYYYYYOO ',
      '  OODDDDOO  ',
      '   OOOOOO   ',
    ],
    // Bubbling Green Cauldron / Haunted Tomb
    obsLarge: [
      '    E  E  E   ',
      '   EEEEEEEE   ',
      '  EEEEEEEEEE  ',
      '  KKKKKKKKKK  ',
      ' KKKKKKKKKKKK ',
      ' KKGGKKKKGGKK ',
      ' KKKKKKKKKKKK ',
      ' KKKKKKKKKKKK ',
      ' KKKKKOOOKKKK ',
      '  KKKKKKKKKK  ',
      '   KKKKKKKK   ',
      '  KKK    KKK  ',
    ],
    obsSmallAlt: [
      '   TTTTTT   ',
      '  TTSSSSST  ',
      '  TSKKSKKT  ',
      '  TSSKKSST  ',
      '  TSKKSKKT  ',
      '  TSSTTSST  ',
      '  TSSTTSST  ',
      '  TTSSSSTT  ',
      ' TTTTTTTTTT ',
      ' KKKKKKKKKK ',
    ],
    fly1: [
      'VV                VV',
      'VVV              VVV',
      'VVKKK          KKKVV',
      'KKKKKKK  KK  KKKKKKK',
      '  KKKKKKYKKYKKKKKK  ',
      '    KKKKKKKKKKKK    ',
      '       KKKKKK       ',
      '         KK         ',
    ],
    fly2: [
      '         KK         ',
      '       KKYYKK       ',
      '    KKKKKKKKKKKK    ',
      '  KKKKKKKKKKKKKKKK  ',
      'KKKKKKK  KK  KKKKKKK',
      'VVKKK          KKKVV',
      'VVV              VVV',
      'VV                VV',
    ],
  },

  // =========================================================================
  // 6. SANTA — Jolly Santa Claus with fluffy beard & toy sack!
  // =========================================================================
  santa: {
    idle: [
      '         RRRRR        ',
      '        RRRRRRR       ',
      '      WRRRRRRRRR      ',
      '     WWWWWWWWWWW      ',
      '       PPPPPPP        ',
      '       PKPPKPP        ',
      '      WWWWWWWWW       ',
      '   GG WWWWWWWWW       ',
      '  GGGGRRRRRRRRR       ',
      ' GGLGGRRRRRRRRRW      ',
      ' GGGGGRRRRRRRRRW      ',
      '  GGGGRRRRRRRRR       ',
      '      KKKKYKKKK       ',
      '      RRRRRRRRR       ',
      '      WWWWWWWWW       ',
      '      RRRR RRRR       ',
      '      RRRR RRRR       ',
      '      DDDD DDDD       ',
      '      KKKK KKKK       ',
      '      KKKK KKKK       ',
      '     KKKKK KKKKK      ',
      '                      ',
      '                      ',
    ],
    run1: [
      '         RRRRR        ',
      '        RRRRRRR       ',
      '      WRRRRRRRRR      ',
      '     WWWWWWWWWWW      ',
      '       PPPPPPP        ',
      '       PKPPKPP        ',
      '      WWWWWWWWW       ',
      '  GGG WWWWWWWWW       ',
      ' GGLGGRRRRRRRRR       ',
      ' GGGGGRRRRRRRRRW      ',
      '  GGGGRRRRRRRRR       ',
      '      KKKKYKKKK       ',
      '      WWWWWWWWW       ',
      '     RRRR   RRRR      ',
      '    DDDD     RRRR     ',
      '    KKKK     KKKK     ',
      '   KKKKK     KKKKK    ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    run2: [
      '         RRRRR        ',
      '        RRRRRRR       ',
      '      WRRRRRRRRR      ',
      '     WWWWWWWWWWW      ',
      '       PPPPPPP        ',
      '       PKPPKPP        ',
      '      WWWWWWWWW       ',
      '  GGG WWWWWWWWW       ',
      ' GGLGGRRRRRRRRR       ',
      ' GGGGGRRRRRRRRRW      ',
      '  GGGGRRRRRRRRR       ',
      '      KKKKYKKKK       ',
      '      WWWWWWWWW       ',
      '      RRRR RRRR       ',
      '      DDDD  DDDD      ',
      '      KKKK   KKKK     ',
      '     KKKKK   KKKKK    ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    crash: [
      '       RRRRR          ',
      '      RRRRRRR         ',
      '    WRRRRRRRRR        ',
      '   WWWWWWWWWWW        ',
      '     PPWPPWP          ',
      '    WWWWWWWWW         ',
      ' GG WWWWWWWWW         ',
      'GGGGGRRRRRRRRRW       ',
      ' GGGGRRRRRRRRR        ',
      '     KKKKYKKKK        ',
      '     WWWWWWWWW        ',
      '    RRRR   RRRR       ',
      '   KKKK     KKKK      ',
      '  KKKKK     KKKKK     ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    duck1: [
      '                      ',
      '          RRRRR       ',
      '    GGG WRRRRRRR      ',
      '   GGLGWWWWWWWWW      ',
      '   GGGGGRPPKPPKP      ',
      '    GGGGRWWWWWWWWW    ',
      '      RRKKKKYKKKK     ',
      '     RRRR   RRRR      ',
      '    KKKK    KKKK      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    duck2: [
      '                      ',
      '          RRRRR       ',
      '     GG WRRRRRRR      ',
      '   GGLGWWWWWWWWW      ',
      '   GGGGGRPPKPPKP      ',
      '    GGGGRWWWWWWWWW    ',
      '      RRKKKKYKKKK     ',
      '      RRRR  RRRR      ',
      '     KKKK   KKKK      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    // Snow-capped Brick Chimney
    obsSmall: [
      ' WWWWWWWWWW ',
      'WSSSSSSSSSSW',
      ' NNNWNNWNNN ',
      ' NWNNNNNNWN ',
      ' NNNNNNNNNN ',
      ' NNNWNNWNNN ',
      ' NWNNNNNNWN ',
      ' NNNNNNNNNN ',
      ' NNNWNNWNNN ',
      ' NNNNNNNNNN ',
    ],
    // Decorated Christmas Tree
    obsLarge: [
      '      YY      ',
      '     YYYY     ',
      '      GG      ',
      '     GRGG     ',
      '    GGLGBG    ',
      '     GGGG     ',
      '    GRGGLG    ',
      '   GGBGGGRG   ',
      '    GGGGGG    ',
      '   GGYGGGLG   ',
      '  GRGGBGGRGG  ',
      ' GGGGGGGGGGGG ',
      '     NNNN     ',
      '     NNNN     ',
    ],
    // Cute Snowman
    obsSmallAlt: [
      '    KKKK    ',
      '   WWWWWW   ',
      '   WKWWKW   ',
      '   WWWORW   ',
      '   BBBBBB   ',
      '  WWBWWBWW  ',
      '  WWKWWWWW  ',
      '  WWKWWWWW  ',
      '   WWWWWW   ',
      '  SSSSSSSS  ',
    ],
    // Flying Reindeer!
    fly1: [
      '  N N               ',
      '   NNN          N   ',
      '   NNNR         N   ',
      '  NNNNNNNNNNNNNNN   ',
      '     NNNNNNNNN      ',
      '    N         N     ',
      '   N           N    ',
    ],
    fly2: [
      '  N N               ',
      '   NNN          N   ',
      '   NNNR         N   ',
      '  NNNNNNNNNNNNNNN   ',
      '     NNNNNNNNN      ',
      '      N     N       ',
      '       N   N        ',
    ],
  },

  // =========================================================================
  // 7. MARIO — Iconic red-capped pixel hero vs. pipes, mushrooms & ? blocks
  // =========================================================================
  mario: {
    idle: [
      '       RRRRR          ',
      '      RRRRRRRRR       ',
      '      NNNPPKPP        ',
      '     NPNPPPKPPP       ',
      '     NPNNPPPKPPP      ',
      '     NNPPPPNNNN       ',
      '       PPPPPPP        ',
      '      RRBRRR          ',
      '     RRRBRRRBRR       ',
      '    RRRRBBBBRRRR      ',
      '    WWBRYBBYRBWW      ',
      '    WWBBBBBBBBWW      ',
      '      BBBBBBBB        ',
      '      BBB  BBB        ',
      '      BBB  BBB        ',
      '     NNN    NNN       ',
      '    NNNN    NNNN      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    run1: [
      '       RRRRR          ',
      '      RRRRRRRRR       ',
      '      NNNPPKPP        ',
      '     NPNPPPKPPP       ',
      '     NPNNPPPKPPP      ',
      '     NNPPPPNNNN       ',
      '       PPPPPPP        ',
      '     RRRBRRR WW       ',
      '   WWRRRBBBBWW        ',
      '   WW BRYBBYBB        ',
      '      BBBBBBBB        ',
      '     BBB   BBB        ',
      '    BBB     BBB       ',
      '   NNN      NNN       ',
      '   NNN      NNNN      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    run2: [
      '       RRRRR          ',
      '      RRRRRRRRR       ',
      '      NNNPPKPP        ',
      '     NPNPPPKPPP       ',
      '     NPNNPPPKPPP      ',
      '     NNPPPPNNNN       ',
      '       PPPPPPP        ',
      '      RRBRRR          ',
      '     RRRBRRRBRR       ',
      '    WWRRBBBBWW        ',
      '      BRYBBYBB        ',
      '      BBBBBBBB        ',
      '      BBB  BBB        ',
      '     NNN    NNN       ',
      '     NNN   NNNN       ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    crash: [
      '      RRRRR           ',
      '     RRRRRRRRR        ',
      '     NNNPPWPP         ',
      '    NPNPPWWPPP        ',
      '    NNPPPPNNNN        ',
      '   WW RRBRRR WW       ',
      '     RRRBBBB          ',
      '     BRYBBYBB         ',
      '     BBBBBBBB         ',
      '    BBB    BBB        ',
      '   NNNN    NNNN       ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    duck1: [
      '                      ',
      '         RRRRR        ',
      '        RRRRRRRRR     ',
      '        NNNPPKPP      ',
      '       NPNNPPPKPPP    ',
      '      WWNNPPPPNNNN    ',
      '      BRYBBYBBBBWW    ',
      '      BBBBBBBBBB      ',
      '     NNN     NNN      ',
      '    NNNN    NNNN      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    duck2: [
      '                      ',
      '         RRRRR        ',
      '        RRRRRRRRR     ',
      '        NNNPPKPP      ',
      '       NPNNPPPKPPP    ',
      '       WNNPPPPNNNN    ',
      '      BRYBBYBBBBWW    ',
      '      BBBBBBBBBB      ',
      '      NNN   NNN       ',
      '     NNNN   NNNN      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
      '                      ',
    ],
    // Grumpy Mushroom Enemy
    obsSmall: [
      '    TTTTTT    ',
      '  TTTTTTTTTT  ',
      ' TTTKKTTKKTTT ',
      ' TTTTTTTTTTTT ',
      ' TTTTTTTTTTTT ',
      '   CCCCCCCC   ',
      '   CKCCCCKC   ',
      '   CCCCCCCC   ',
      '  KKKK  KKKK  ',
      '  KKKK  KKKK  ',
    ],
    // Iconic Green Warp Pipe
    obsLarge: [
      ' KKKKKKKKKKKK ',
      ' KEEEEEEEEEEK ',
      ' KEGGGGGGGGGK ',
      ' KEEEEEEEEEEK ',
      ' KKKKKKKKKKKK ',
      '  KEGGGGGGGK  ',
      '  KEGGGGGGGK  ',
      '  KEGGGGGGGK  ',
      '  KEGGGGGGGK  ',
      '  KEGGGGGGGK  ',
      '  KEGGGGGGGK  ',
      '  KEGGGGGGGK  ',
      '  KEGGGGGGGK  ',
      '  KKKKKKKKKK  ',
    ],
    // ? Question Coin Block
    obsSmallAlt: [
      ' KKKKKKKKKKKK ',
      ' KYYYYYYYYYYK ',
      ' KYOYYOOYYOYK ',
      ' KYYYYOOYYYYK ',
      ' KYYYYOYYYYYK ',
      ' KYYYYOYYYYYK ',
      ' KYYYYYYYYYYK ',
      ' KYYYYOYYYYYK ',
      ' KYYYYYYYYYYK ',
      ' KYOYYYYYYOYK ',
      ' KOOOOOOOOOOK ',
      ' KKKKKKKKKKKK ',
    ],
    // Flying Winged Shell
    fly1: [
      '  WW             ',
      ' WWWW            ',
      '  WW GGGGGGG     ',
      '   GGEGGGGGGGK   ',
      '   WWWWWWWWWWK   ',
      '    CCC   CCC    ',
    ],
    fly2: [
      '     GGGGGGG     ',
      '   GGEGGGGGGGK   ',
      '  WWWWWWWWWWWK   ',
      ' WWWW  CCC  CCC  ',
      '  WW             ',
      '                 ',
    ],
  },
};

// ---------------------------------------------------------------------------
// Custom Parallax World Backgrounds & Ground Renderers (better than clones!)
// ---------------------------------------------------------------------------

/** Konoha rooftop skyline + Torii gates for Naruto */
export function drawKonohaBackground(ctx, groundY, offset, pal) {
  ctx.save();
  const cycleW = 240;
  const start = -((offset % cycleW) + cycleW) % cycleW;

  // Distant Konoha hills & Hokage cliff silhouette
  ctx.fillStyle = pal.skyline || '#dbeafe';
  ctx.globalAlpha = 0.55;
  for (let x = start * 0.45; x < 680; x += 180) {
    ctx.beginPath();
    ctx.moveTo(x, groundY);
    ctx.lineTo(x + 48, groundY - 46);
    ctx.lineTo(x + 120, groundY - 42);
    ctx.lineTo(x + 178, groundY);
    ctx.fill();
  }

  // Pagoda roofs & Torii gates
  ctx.globalAlpha = 0.72;
  for (let x = start; x < 680; x += cycleW) {
    const bx = Math.round(x);
    // Traditional wooden roof house
    ctx.fillStyle = pal.skyline || '#cbd5e1';
    ctx.fillRect(bx + 18, groundY - 28, 44, 28);
    ctx.fillStyle = pal.skylineWin || '#f97316';
    ctx.fillRect(bx + 12, groundY - 32, 56, 6);
    ctx.fillRect(bx + 18, groundY - 36, 44, 4);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(bx + 28, groundY - 18, 6, 6);
    ctx.fillRect(bx + 46, groundY - 18, 6, 6);

    // Classic red Torii gate
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(bx + 136, groundY - 34, 4, 34);
    ctx.fillRect(bx + 162, groundY - 34, 4, 34);
    ctx.fillRect(bx + 130, groundY - 36, 42, 4);
    ctx.fillRect(bx + 134, groundY - 28, 34, 3);
  }
  ctx.restore();
}

/** Squid Game arena wall + subtle Red/Green Light indicator & giant doll silhouette */
export function drawSquidBackground(ctx, groundY, offset, pal, score = 0) {
  ctx.save();
  // Iconic pastel blue sky gradient band near horizon
  ctx.fillStyle = pal.skyline || '#bae6fd';
  ctx.globalAlpha = 0.45;
  ctx.fillRect(0, groundY - 58, 600, 58);

  // Arena sandy wall with geometric triangle/circle/square murals
  const cycleW = 180;
  const start = -((offset % cycleW) + cycleW) % cycleW;
  ctx.globalAlpha = 0.55;
  for (let x = start; x < 680; x += cycleW) {
    const bx = Math.round(x);
    ctx.fillStyle = '#f5d0c5';
    ctx.fillRect(bx, groundY - 30, cycleW - 2, 30);
    // Pink pillar
    ctx.fillStyle = '#e11d64';
    ctx.fillRect(bx + 84, groundY - 34, 8, 34);
    // Subtle geometric symbol on wall
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(bx + 36, groundY - 20, 10, 10);
    ctx.fillStyle = '#f5d0c5';
    ctx.fillRect(bx + 38, groundY - 18, 6, 6);
  }

  // Subtle Red Light / Green Light beacon alternating with milestones
  const isRedLight = Math.floor(score / 150) % 2 === 1;
  const lightColor = isRedLight ? '#ef4444' : '#22c55e';
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(14, 12, 10, 10);
  ctx.fillStyle = lightColor;
  ctx.fillRect(16, 14, 6, 6);
  ctx.restore();
}

/** Nevermore Gothic Castle & iron cemetery fence for Wednesday */
export function drawWednesdayBackground(ctx, groundY, offset, pal) {
  ctx.save();
  const cycleW = 220;
  const start = -((offset % cycleW) + cycleW) % cycleW;
  ctx.fillStyle = pal.skyline || '#1e1b2e';
  ctx.globalAlpha = 0.8;
  for (let x = start; x < 680; x += cycleW) {
    const bx = Math.round(x);
    // Gothic castle spire
    ctx.fillRect(bx + 24, groundY - 46, 26, 46);
    ctx.fillRect(bx + 28, groundY - 58, 18, 12);
    ctx.fillRect(bx + 34, groundY - 72, 6, 14);
    // Glowing moonlit arched windows
    ctx.fillStyle = pal.skylineWin || '#a78bfa';
    ctx.fillRect(bx + 33, groundY - 40, 8, 12);
    ctx.fillStyle = pal.skyline || '#1e1b2e';
    // Side turret
    ctx.fillRect(bx + 122, groundY - 38, 22, 38);
    ctx.fillRect(bx + 128, groundY - 50, 10, 12);
  }

  // Scrolling wrought-iron fence posts along the ground edge
  ctx.fillStyle = '#334155';
  ctx.globalAlpha = 0.55;
  const fenceStart = -((offset * 1.4) % 24);
  for (let x = fenceStart; x < 620; x += 24) {
    ctx.fillRect(Math.round(x), groundY - 14, 2, 14);
    ctx.fillRect(Math.round(x) - 2, groundY - 10, 24, 1.5);
  }
  ctx.restore();
}

/** Burning Tokyo skyline & crimson horizon glow for Godzilla */
export function drawGodzillaBackground(ctx, groundY, offset, pal) {
  ctx.save();
  // Dramatic fiery horizon band
  const grad = ctx.createLinearGradient(0, groundY - 75, 0, groundY);
  grad.addColorStop(0, 'rgba(239,68,68,0)');
  grad.addColorStop(1, 'rgba(239,68,68,0.22)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, groundY - 75, 600, 75);

  const cycleW = 200;
  const start = -((offset % cycleW) + cycleW) % cycleW;
  for (let x = start; x < 680; x += cycleW) {
    const bx = Math.round(x);
    ctx.fillStyle = pal.skyline || '#18181b';
    ctx.fillRect(bx + 8, groundY - 48, 26, 48);
    ctx.fillRect(bx + 42, groundY - 30, 32, 30);
    ctx.fillRect(bx + 86, groundY - 62, 22, 62);
    ctx.fillRect(bx + 94, groundY - 78, 4, 16); // Tokyo Tower antenna
    ctx.fillRect(bx + 124, groundY - 38, 36, 38);
    ctx.fillRect(bx + 170, groundY - 24, 22, 24);

    // Warm city windows
    ctx.fillStyle = pal.skylineWin || '#f59e0b';
    ctx.globalAlpha = 0.7;
    ctx.fillRect(bx + 14, groundY - 38, 4, 4);
    ctx.fillRect(bx + 22, groundY - 28, 4, 4);
    ctx.fillRect(bx + 92, groundY - 44, 4, 4);
    ctx.fillRect(bx + 132, groundY - 28, 4, 4);
    ctx.fillRect(bx + 144, groundY - 18, 4, 4);
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

/** Haunted graveyard silhouettes & gnarly trees for Halloween */
export function drawHalloweenBackground(ctx, groundY, offset, pal) {
  ctx.save();
  const cycleW = 220;
  const start = -((offset % cycleW) + cycleW) % cycleW;
  ctx.fillStyle = pal.skyline || '#1e1633';
  ctx.globalAlpha = 0.75;
  for (let x = start; x < 680; x += cycleW) {
    const bx = Math.round(x);
    // Spooky gnarly tree
    ctx.fillRect(bx + 36, groundY - 42, 6, 42);
    ctx.fillRect(bx + 22, groundY - 38, 16, 4);
    ctx.fillRect(bx + 18, groundY - 46, 4, 10);
    ctx.fillRect(bx + 42, groundY - 34, 16, 4);
    ctx.fillRect(bx + 54, groundY - 42, 4, 10);

    // Haunted hill & distant house
    ctx.fillRect(bx + 126, groundY - 32, 34, 32);
    ctx.fillRect(bx + 122, groundY - 36, 42, 6);
    ctx.fillRect(bx + 134, groundY - 48, 18, 12);
    // Glowing amber window
    ctx.fillStyle = '#f97316';
    ctx.fillRect(bx + 138, groundY - 22, 6, 8);
    ctx.fillStyle = pal.skyline || '#1e1633';
  }
  ctx.restore();
}

/** Snowy pine forest & cozy village roofs for Santa */
export function drawSantaBackground(ctx, groundY, offset, pal) {
  ctx.save();
  const cycleW = 200;
  const start = -((offset % cycleW) + cycleW) % cycleW;
  for (let x = start; x < 680; x += cycleW) {
    const bx = Math.round(x);
    // Snowy hills
    ctx.fillStyle = pal.skyline || '#1e3a5f';
    ctx.globalAlpha = 0.55;
    ctx.fillRect(bx, groundY - 22, 100, 22);
    ctx.fillRect(bx + 12, groundY - 32, 76, 10);
    // Pine trees dusted with white snow
    const treeXs = [bx + 116, bx + 150, bx + 178];
    treeXs.forEach((tx, idx) => {
      const h = idx === 1 ? 38 : 26;
      ctx.fillStyle = '#0f3d2e';
      ctx.globalAlpha = 0.78;
      ctx.fillRect(tx, groundY - h, 14, h);
      ctx.fillRect(tx + 3, groundY - h - 8, 8, 8);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(tx + 3, groundY - h - 8, 8, 3);
    });
  }
  ctx.restore();
}

/** Rolling Mushroom Kingdom hills & classic brick ground for Mario */
export function drawMarioBackground(ctx, groundY, offset, pal) {
  ctx.save();
  const cycleW = 220;
  const start = -((offset % cycleW) + cycleW) % cycleW;
  for (let x = start; x < 680; x += cycleW) {
    const bx = Math.round(x);
    // Big green pixel hill
    ctx.fillStyle = '#22c55e';
    ctx.globalAlpha = 0.35;
    ctx.fillRect(bx + 16, groundY - 26, 56, 26);
    ctx.fillRect(bx + 24, groundY - 36, 40, 10);
    ctx.fillRect(bx + 34, groundY - 42, 20, 6);
    // Tiny bush
    ctx.fillStyle = '#16a34a';
    ctx.globalAlpha = 0.45;
    ctx.fillRect(bx + 132, groundY - 12, 34, 12);
    ctx.fillRect(bx + 138, groundY - 18, 22, 6);
  }
  ctx.restore();
}

/** Classic Mario brick-and-grass ground stripe */
export function drawMarioGround(ctx, groundY, offset, width) {
  // Lush grass lip
  ctx.fillStyle = '#16a34a';
  ctx.fillRect(0, groundY, width, 3);
  ctx.fillStyle = '#4ade80';
  ctx.fillRect(0, groundY, width, 1);
  // Terracotta brick base
  ctx.fillStyle = '#b45309';
  ctx.fillRect(0, groundY + 3, width, 17);
  ctx.fillStyle = '#78350f';
  const step = 16;
  const start = -((offset % step) + step) % step;
  for (let x = start; x < width + step; x += step) {
    const rx = Math.round(x);
    ctx.fillRect(rx, groundY + 3, 1, 8);
    ctx.fillRect(rx + 8, groundY + 11, 1, 9);
    ctx.fillRect(rx, groundY + 10, step, 1);
  }
}

/** Snowy rooftop ground for Santa */
export function drawSnowGround(ctx, groundY, offset, width) {
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, groundY, width, 6);
  ctx.fillStyle = '#cbd5e1';
  ctx.fillRect(0, groundY + 6, width, 14);
  ctx.fillStyle = '#e2e8f0';
  const step = 32;
  const start = -((offset % step) + step) % step;
  for (let x = start; x < width + step; x += step) {
    ctx.fillRect(Math.round(x), groundY - 1, 14, 2);
    ctx.fillRect(Math.round(x) + 18, groundY + 3, 8, 2);
  }
}

/** Ambient drifting particles (leaves, snow, rain, embers, sparkles) */
export function drawWorldParticles(ctx, variant, particles) {
  if (!particles || !particles.length) return;
  ctx.save();
  for (const p of particles) {
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    if (variant === 'wednesday') {
      // Diagonal gothic rain streak
      ctx.fillRect(Math.round(p.x), Math.round(p.y), 1, 7);
    } else if (variant === 'naruto') {
      // Swirling Konoha leaf / sakura petal
      ctx.fillRect(Math.round(p.x), Math.round(p.y), 4, 2);
      ctx.fillRect(Math.round(p.x) + 1, Math.round(p.y) - 1, 2, 2);
    } else if (variant === 'santa' || variant === 'halloween') {
      // Pixel snowflake or twilight sparkle
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    } else if (variant === 'godzilla') {
      // Glowing ember / atomic spark
      ctx.fillRect(Math.round(p.x), Math.round(p.y), 2, 3);
    } else {
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    }
  }
  ctx.restore();
}
