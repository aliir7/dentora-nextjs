import { test, expect } from 'vitest';
import { makeUnit } from '@/features/showroom/model';
import { clampAngle, parts } from '@/features/showroom/config';

test('showroom geometry remains finite and batches by material', () => {
  const meshes = makeUnit();
  expect(meshes.length).toBeLessThanOrEqual(10);
  expect(new Set(meshes.map((m) => m.finish)).size).toBe(meshes.length);
  for (const { geometry } of meshes) {
    expect(geometry.attributes.position.array.every(Number.isFinite)).toBe(true);
    expect(geometry.attributes.normal.array.every(Number.isFinite)).toBe(true);
    geometry.dispose();
  }
  expect(parts.every((part) => clampAngle(part.angle) === part.angle)).toBe(true);
  expect(clampAngle(-100)).toBe(-1.16);
  expect(clampAngle(100)).toBe(1.16);
});
