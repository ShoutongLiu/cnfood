// apps/web/src/__tests__/store-and-repo.test.ts
import { describe, expect, it } from 'vitest';
import { createLocalRepository } from '../services/localRepository';
import { createGameStore } from '../store/useGameStore';

function createMemoryStorage(broken = false): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear: () => map.clear(),
    key: (i: number) => Array.from(map.keys())[i] ?? null,
    getItem: (k: string) => {
      if (broken) throw new Error('Quota/Privacy blocked');
      return map.get(k) ?? null;
    },
    setItem: (k: string, v: string) => {
      if (broken) throw new Error('Quota/Privacy blocked');
      map.set(k, v);
    },
    removeItem: (k: string) => map.delete(k),
  };
}

describe('LocalRepository & GameStore', () => {
  it('gracefully falls back to in-memory save when storage throws or holds corrupted JSON', async () => {
    const brokenRepo = createLocalRepository(createMemoryStorage(true));
    const save = await brokenRepo.loadSave();
    expect(save.version).toBe(1);
    expect(save.unlockedLevelId).toBe(1);

    const mem = createMemoryStorage(false);
    mem.setItem('wok_and_wander_save_v1', '{not-valid-json');
    const corruptRepo = createLocalRepository(mem);
    const recovered = await corruptRepo.loadSave();
    expect(recovered.coins).toBe(0);
  });

  it('drops brand-new player straight into Level 1 Order 1 and supports F-grade free retry', async () => {
    const repo = createLocalRepository(createMemoryStorage(false));
    const store = createGameStore(repo);

    await store.getState().initGame();
    expect(store.getState().currentLevelId).toBe(1);
    expect(store.getState().currentOrderIndex).toBe(0);
    expect(store.getState().activeModal).toBe('none');
    expect(store.getState().phase).toBe('cooking');

    // Level 1 Order 1 is jianbing (3 steps): intentionally score < 50 -> F grade
    await store.getState().completeCurrentStep({ stepScore: 30 });
    await store.getState().completeCurrentStep({ stepScore: 25 });
    await store.getState().completeCurrentStep({ stepScore: 30 });

    expect(store.getState().phase).toBe('dish_result');
    expect(store.getState().lastDishOutcome?.grade).toBe('F');
    // F-grade does NOT write coins or passport before player chooses retry vs accept
    expect(store.getState().save.coins).toBe(0);
    expect(store.getState().save.passport.jianbing).toBeUndefined();

    // Retry current order without advancing order index
    store.getState().retryCurrentOrder();
    expect(store.getState().phase).toBe('cooking');
    expect(store.getState().currentOrderIndex).toBe(0);
    expect(store.getState().currentStepIndex).toBe(0);

    // Fail again and accept F-grade via nextOrderOrSettleLevel(): awards comfort coins, does NOT unlock passport
    await store.getState().completeCurrentStep({ stepScore: 30 });
    await store.getState().completeCurrentStep({ stepScore: 25 });
    await store.getState().completeCurrentStep({ stepScore: 30 });
    const comfortCoins = store.getState().lastDishOutcome?.earnedCoins ?? 0;
    expect(comfortCoins).toBeGreaterThan(0);
    expect(store.getState().save.coins).toBe(0);

    await store.getState().nextOrderOrSettleLevel();
    expect(store.getState().phase).toBe('cooking');
    expect(store.getState().currentOrderIndex).toBe(1);
    expect(store.getState().save.coins).toBe(comfortCoins);
    expect(store.getState().save.passport.jianbing?.unlocked).toBeFalsy();
  });

  it('guards against concurrent double-calls, wrong-phase calls, and non-F retries', async () => {
    const baseRepo = createLocalRepository(createMemoryStorage(false));
    let recordCalls = 0;
    let settleCalls = 0;
    const delayedRepo: typeof baseRepo = {
      ...baseRepo,
      async recordDishCooked(entry) {
        recordCalls += 1;
        await new Promise((r) => setTimeout(r, 15));
        return baseRepo.recordDishCooked(entry);
      },
      async settleLevel(params) {
        settleCalls += 1;
        await new Promise((r) => setTimeout(r, 15));
        return baseRepo.settleLevel(params);
      },
    };
    const store = createGameStore(delayedRepo);
    await store.getState().initGame();

    // Calling nextOrderOrSettleLevel during 'cooking' phase is a no-op
    await store.getState().nextOrderOrSettleLevel();
    expect(store.getState().currentOrderIndex).toBe(0);
    expect(store.getState().levelOrderScores).toHaveLength(0);

    // Advance to final step of Order 1 and fire two concurrent completeCurrentStep calls
    await store.getState().completeCurrentStep({ stepScore: 95 });
    await store.getState().completeCurrentStep({ stepScore: 95 });
    await Promise.all([
      store.getState().completeCurrentStep({ stepScore: 95 }),
      store.getState().completeCurrentStep({ stepScore: 95 }),
    ]);

    expect(recordCalls).toBe(1);
    expect(store.getState().phase).toBe('dish_result');
    expect(store.getState().lastDishOutcome?.grade).toBe('S');
    const coinsAfterOrder1 = store.getState().save.coins;
    expect(coinsAfterOrder1).toBeGreaterThan(0);

    // Extra completeCurrentStep in 'dish_result' phase is ignored
    await store.getState().completeCurrentStep({ stepScore: 95 });
    expect(recordCalls).toBe(1);
    expect(store.getState().save.coins).toBe(coinsAfterOrder1);

    // retryCurrentOrder is ignored on non-F grade
    store.getState().retryCurrentOrder();
    expect(store.getState().phase).toBe('dish_result');
    expect(store.getState().lastDishOutcome?.grade).toBe('S');

    // Double-calling nextOrderOrSettleLevel concurrently advances only once
    await Promise.all([
      store.getState().nextOrderOrSettleLevel(),
      store.getState().nextOrderOrSettleLevel(),
    ]);
    expect(store.getState().currentOrderIndex).toBe(1);
    expect(store.getState().levelOrderScores).toHaveLength(1);

    // Finish Order 2 and Order 3, then double-call settle
    for (let i = 0; i < 2; i++) {
      await store.getState().completeCurrentStep({ stepScore: 90 });
      await store.getState().completeCurrentStep({ stepScore: 90 });
      await store.getState().completeCurrentStep({ stepScore: 90 });
      if (i === 0) {
        await store.getState().nextOrderOrSettleLevel();
      } else {
        await Promise.all([
          store.getState().nextOrderOrSettleLevel(),
          store.getState().nextOrderOrSettleLevel(),
        ]);
      }
    }

    expect(settleCalls).toBe(1);
    expect(store.getState().phase).toBe('level_clear');
    expect(store.getState().lastDishOutcome).toBeNull();
  });

  it('settles Level 1 after all 3 orders, unlocks Level 2, and opens map for returning player', async () => {
    const storage = createMemoryStorage(false);
    const repo = createLocalRepository(storage);
    const store = createGameStore(repo);

    await store.getState().initGame();

    // Complete all 3 jianbing orders in Level 1 with high scores
    for (let orderIdx = 0; orderIdx < 3; orderIdx++) {
      expect(store.getState().currentOrderIndex).toBe(orderIdx);
      await store.getState().completeCurrentStep({ stepScore: 95 });
      await store.getState().completeCurrentStep({ stepScore: 95 });
      await store.getState().completeCurrentStep({ stepScore: 95, modifierMatched: true });
      expect(store.getState().phase).toBe('dish_result');
      await store.getState().nextOrderOrSettleLevel();
    }

    const settled = store.getState();
    expect(settled.phase).toBe('level_clear');
    expect(settled.lastLevelSummary?.earnedStars).toBe(3);
    expect(settled.lastLevelSummary?.firstClearBonusCoins).toBe(50);
    expect(settled.save.unlockedLevelId).toBe(2);
    expect(settled.save.levels['1']?.cleared).toBe(true);
    expect(settled.save.levels['1']?.bestStars).toBe(3);

    // Returning player initializing from persisted storage opens map on latest unlocked level
    const returningStore = createGameStore(createLocalRepository(storage));
    await returningStore.getState().initGame();
    expect(returningStore.getState().hydrated).toBe(true);
    expect(returningStore.getState().currentLevelId).toBe(2);
    expect(returningStore.getState().activeModal).toBe('map');
    expect(returningStore.getState().phase).toBe('cooking');
  });

  it('persists toggleLanguage and toggleMute preferences to storage', async () => {
    const storage = createMemoryStorage(false);
    const store = createGameStore(createLocalRepository(storage));

    await store.getState().initGame();
    expect(store.getState().save.lang).toBe('zh');
    expect(store.getState().save.muted).toBe(false);

    await store.getState().toggleLanguage();
    await store.getState().toggleMute();
    expect(store.getState().save.lang).toBe('en');
    expect(store.getState().save.muted).toBe(true);

    // Reload in a brand new store instance backed by the same storage
    const reloadedStore = createGameStore(createLocalRepository(storage));
    await reloadedStore.getState().initGame();
    expect(reloadedStore.getState().save.lang).toBe('en');
    expect(reloadedStore.getState().save.muted).toBe(true);
  });
});
