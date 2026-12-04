// apps/web/src/services/localRepository.ts
import {
  LEVELS,
  PlayerSaveSchema,
  applyDishToSave,
  applyLevelSettlement,
  createInitialSave,
  type PlayerSave,
} from '@repo/game-core';
import type { GameDataRepository } from './repository';

const STORAGE_KEY = 'wok_and_wander_save_v1';

export function createLocalRepository(customStorage?: Storage): GameDataRepository {
  let memoryFallback: PlayerSave = createInitialSave('zh');

  const getStorage = (): Storage | null => {
    if (customStorage) return customStorage;
    try {
      return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null;
    } catch {
      return null;
    }
  };

  const persist = (save: PlayerSave): PlayerSave => {
    memoryFallback = save;
    const storage = getStorage();
    if (storage) {
      try {
        storage.setItem(STORAGE_KEY, JSON.stringify(save));
      } catch {
        // Keep memoryFallback when storage quota or privacy mode blocks write
      }
    }
    return save;
  };

  const readCurrent = (): PlayerSave => {
    const storage = getStorage();
    if (!storage) return memoryFallback;
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (!raw) return persist(memoryFallback);
      const parsed = PlayerSaveSchema.safeParse(JSON.parse(raw));
      if (!parsed.success) return persist(createInitialSave('zh'));
      memoryFallback = parsed.data;
      return parsed.data;
    } catch {
      return memoryFallback;
    }
  };

  return {
    async loadSave() {
      return readCurrent();
    },
    async savePreferences(prefs) {
      const current = readCurrent();
      return persist({
        ...current,
        ...prefs,
        updatedAt: new Date().toISOString(),
      });
    },
    async recordDishCooked(entry) {
      const current = readCurrent();
      return persist(applyDishToSave(current, entry));
    },
    async settleLevel({ levelId, orderScores }) {
      const current = readCurrent();
      const level = LEVELS.find((l) => l.levelId === levelId) ?? LEVELS[0];
      const result = applyLevelSettlement(current, {
        level,
        orderScores,
        totalPlayableLevels: LEVELS.length,
      });
      persist(result.save);
      return result;
    },
    async resetSave() {
      return persist(createInitialSave(memoryFallback.lang));
    },
  };
}

export const localRepository = createLocalRepository();
