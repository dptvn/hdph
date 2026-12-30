// Gộp toàn bộ dữ liệu giáo trình
import { site, heroStats, principles, startSteps, redFlags, disclaimer } from './site.mjs';
import { level0 } from './level-0.mjs';
import { level1 } from './level-1.mjs';
import { level2 } from './level-2.mjs';
import { level3 } from './level-3.mjs';
import { level4 } from './level-4.mjs';
import { level5 } from './level-5.mjs';
import {
  screener,
  plan12Weeks,
  sampleSession,
  fourSteps,
  tenTechniques,
  easyWords,
  mouthExercises,
  vocabularyThemes,
  troubleshooting,
  credits,
} from './extras.mjs';

export const levels = [level0, level1, level2, level3, level4, level5];

export const allModules = levels.flatMap((lv) =>
  lv.modules.map((m) => ({ ...m, levelId: lv.id, levelKey: lv.key, levelColor: lv.color }))
);

export const moduleIndex = Object.fromEntries(allModules.map((m) => [m.id, m]));

export {
  site,
  heroStats,
  principles,
  startSteps,
  redFlags,
  disclaimer,
  screener,
  plan12Weeks,
  sampleSession,
  fourSteps,
  tenTechniques,
  easyWords,
  mouthExercises,
  vocabularyThemes,
  troubleshooting,
  credits,
};
