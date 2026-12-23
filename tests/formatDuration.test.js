const { test } = require('node:test');
const assert = require('node:assert');

const { formatDuration } = require('../utils/formatDuration');

test('REQ-11-S1-AC1: exports formatDuration as a CommonJS named function', () => {
    assert.strictEqual(typeof formatDuration, 'function');
});

test('REQ-11-S1-AC2: formats 135 minutes as 2 h 15 min', () => {
    assert.strictEqual(formatDuration(135), '2 h 15 min');
});

test('REQ-11-S1-AC3: formats 45 minutes as 45 min', () => {
    assert.strictEqual(formatDuration(45), '45 min');
});

test('REQ-11-S1-AC4: formats 60 minutes as 1 h', () => {
    assert.strictEqual(formatDuration(60), '1 h');
});

test('REQ-11-S1-AC5: formats 0 minutes as 0 min', () => {
    assert.strictEqual(formatDuration(0), '0 min');
});

test('REQ-11-S1-AC5: throws a TypeError for invalid minute values', () => {
    assert.throws(() => formatDuration(-1), TypeError);
    assert.throws(() => formatDuration(1.5), TypeError);
    assert.throws(() => formatDuration(NaN), TypeError);
    assert.throws(() => formatDuration(Infinity), TypeError);
    assert.throws(() => formatDuration('45'), TypeError);
    assert.throws(() => formatDuration(null), TypeError);
    assert.throws(() => formatDuration(undefined), TypeError);
});
