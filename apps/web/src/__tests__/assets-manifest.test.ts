// apps/web/src/__tests__/assets-manifest.test.ts
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { CHAPTER_REGISTRY, CUSTOMERS, PLAYABLE_RECIPE_LIST } from '@repo/game-core';

const PUBLIC_DIR = path.resolve(__dirname, '../../public');

describe('public Guochao illustration assets manifest', () => {
  it('contains non-empty valid SVG files for all playable chapter backgrounds, customers, and dishes', () => {
    const expectedWebPaths: string[] = [
      ...CHAPTER_REGISTRY.filter((c) => c.playable && c.windowBgAsset).map((c) => c.windowBgAsset!),
      ...Object.values(CUSTOMERS).map((c) => c.avatarAsset),
      ...PLAYABLE_RECIPE_LIST.map((r) => r.illustrationAsset),
    ];

    expect(expectedWebPaths).toHaveLength(21);

    for (const relWebPath of expectedWebPaths) {
      expect(relWebPath.endsWith('.svg'), `Expected .svg asset path: ${relWebPath}`).toBe(true);
      const diskPath = path.join(PUBLIC_DIR, relWebPath.replace(/^\//, ''));
      expect(fs.existsSync(diskPath), `Missing asset: ${relWebPath}`).toBe(true);
      const stat = fs.statSync(diskPath);
      expect(stat.size, `Asset too small: ${relWebPath}`).toBeGreaterThan(1024);
      const content = fs.readFileSync(diskPath, 'utf-8');
      expect(content, `Invalid SVG opening tag: ${relWebPath}`).toContain('<svg');
      expect(content, `Invalid SVG closing tag: ${relWebPath}`).toContain('</svg>');
    }
  });
});
