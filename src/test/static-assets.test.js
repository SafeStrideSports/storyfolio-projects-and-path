import { describe, expect, it } from 'vitest';
import { assetDestination } from '../../scripts/export-static-assets.mjs';

describe('Independent media export', () => {
  it('preserves the asset URL as a local static file', () => {
    expect(assetDestination('/__l5e/assets-v1/abc-123/portrait.webp', '/tmp/export'))
      .toBe('/tmp/export/__l5e/assets-v1/abc-123/portrait.webp');
  });
  it('rejects paths outside the local asset directory', () => {
    expect(() => assetDestination('/../../secret', '/tmp/export')).toThrow();
    expect(() => assetDestination('/__l5e/assets-v1/abc/../../secret', '/tmp/export')).toThrow();
  });
});
