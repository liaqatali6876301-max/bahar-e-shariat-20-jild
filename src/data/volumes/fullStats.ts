export interface VolumeFileStats {
  pages: number;
  words: number;
  ayat: number;
  ahadith: number;
  aqaid: number;
  masail: number;
  waqiat: number;
}

export const VOLUME_FILE_STATS: Record<number, VolumeFileStats> = {
  1: { pages: 52, words: 29727, ayat: 16, ahadith: 1, aqaid: 144, masail: 28, waqiat: 0 },
  2: { pages: 89, words: 46703, ayat: 8, ahadith: 16, aqaid: 0, masail: 203, waqiat: 0 },
  3: { pages: 78, words: 67485, ayat: 22, ahadith: 220, aqaid: 0, masail: 788, waqiat: 1 },
  4: { pages: 20, words: 14201, ayat: 17, ahadith: 25, aqaid: 9, masail: 43, waqiat: 15 },
  5: { pages: 81, words: 56734, ayat: 14, ahadith: 167, aqaid: 1, masail: 423, waqiat: 2 },
  6: { pages: 80, words: 68760, ayat: 15, ahadith: 96, aqaid: 0, masail: 452, waqiat: 0 },
  7: { pages: 44, words: 39156, ayat: 6, ahadith: 49, aqaid: 0, masail: 432, waqiat: 0 },
  8: { pages: 84, words: 72062, ayat: 10, ahadith: 34, aqaid: 0, masail: 800, waqiat: 0 },
  9: { pages: 72, words: 62140, ayat: 12, ahadith: 110, aqaid: 0, masail: 633, waqiat: 1 },
  10: { pages: 57, words: 52693, ayat: 2, ahadith: 29, aqaid: 0, masail: 567, waqiat: 0 },
  11: { pages: 93, words: 88681, ayat: 3, ahadith: 104, aqaid: 0, masail: 719, waqiat: 7 },
  12: { pages: 71, words: 68122, ayat: 2, ahadith: 32, aqaid: 0, masail: 637, waqiat: 6 },
  13: { pages: 60, words: 57803, ayat: 2, ahadith: 24, aqaid: 0, masail: 547, waqiat: 1 },
  14: { pages: 69, words: 66827, ayat: 5, ahadith: 30, aqaid: 0, masail: 712, waqiat: 2 },
  15: { pages: 20, words: 18606, ayat: 0, ahadith: 56, aqaid: 0, masail: 173, waqiat: 0 },
  16: { pages: 138, words: 122536, ayat: 27, ahadith: 843, aqaid: 0, masail: 615, waqiat: 11 },
  17: { pages: 71, words: 66483, ayat: 4, ahadith: 62, aqaid: 0, masail: 789, waqiat: 1 },
  18: { pages: 45, words: 41018, ayat: 3, ahadith: 7, aqaid: 0, masail: 445, waqiat: 1 },
  19: { pages: 36, words: 32095, ayat: 7, ahadith: 2, aqaid: 3, masail: 0, waqiat: 0 },
  20: { pages: 21, words: 19508, ayat: 2, ahadith: 17, aqaid: 2, masail: 250, waqiat: 0 },
};

export const TOTAL_FILE_STATS: VolumeFileStats = { pages: 1281, words: 1091340, ayat: 177, ahadith: 1924, aqaid: 159, masail: 9256, waqiat: 48 };
