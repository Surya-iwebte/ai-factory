const test = require('node:test');
const assert = require('node:assert');
const { createMonsterAd } = require('../utils/monsterAd.js');

test('REQ-9-S1-AC1: calling createMonsterAd() with no arguments returns an object whose brand strictly equals "Monster Energy"', () => {
    const ad = createMonsterAd();
    assert.strictEqual(ad.brand, 'Monster Energy');
});

test('REQ-9-S1-AC2: the returned object has headline, body and callToAction properties, each a non-empty string', () => {
    const ad = createMonsterAd();
    for (const property of ['headline', 'body', 'callToAction']) {
        assert.strictEqual(typeof ad[property], 'string', `${property} should be a string`);
        assert.ok(ad[property].length > 0, `${property} should not be empty`);
    }
});

test('REQ-9-S1-AC3: calling createMonsterAd() twice returns results that are deepStrictEqual with pairwise identical brand, headline, body and callToAction values', () => {
    const first = createMonsterAd();
    const second = createMonsterAd();
    assert.deepStrictEqual(first, second);
    for (const property of ['brand', 'headline', 'body', 'callToAction']) {
        assert.strictEqual(first[property], second[property]);
    }
});
