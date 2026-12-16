const { test } = require('node:test');
const assert = require('node:assert');
const { wordCount } = require('../wordCount');

test('AITEST016-1-S1-AC1: counts the words in plain text', () => {
    assert.strictEqual(wordCount('The quick brown fox jumps'), 5);
});

test('AITEST016-1-S1-AC2: ignores leading, trailing and repeated spaces', () => {
    assert.strictEqual(wordCount('  hello   world  '), 2);
});

test('AITEST016-1-S1-AC3: returns 0 for the empty string', () => {
    assert.strictEqual(wordCount(''), 0);
});

test('AITEST016-1-S1-AC4: treats tabs and newlines as word separators', () => {
    assert.strictEqual(wordCount('one\ttwo\nthree'), 3);
});

test('AITEST016-1-S1-AC3: returns 0 for whitespace-only text', () => {
    assert.strictEqual(wordCount(' \t\n '), 0);
});

test('AITEST016-1-S1-AC3: returns 0 for non-string input instead of throwing', () => {
    assert.strictEqual(wordCount(null), 0);
    assert.strictEqual(wordCount(undefined), 0);
    assert.strictEqual(wordCount(42), 0);
});
