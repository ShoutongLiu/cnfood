// apps/api/src/contracts.ts
import type { PlayerSave, SubmitLevelDto } from '@repo/game-core';

export interface SyncSaveResponseDto {
  save: PlayerSave;
  syncedAt: string;
}

export interface SubmitLevelResponseDto {
  request: SubmitLevelDto;
  verifiedStars: 0 | 1 | 2 | 3;
  bonusCoins: number;
}
