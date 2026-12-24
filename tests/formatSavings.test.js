const test = require('node:test');
const assert = require('node:assert/strict');
const { formatSavings } = require('../utils/formatSavings');

test('REQ-13-S1-AC1: formatSavings(25, 20) returns the savings message', () => {
    assert.strictEqual(formatSavings(25, 20), 'You save $5.00 (20%)');
});

test('REQ-13-S1-AC2: amount has two decimals and the percentage is the whole-percent share of oldPrice', () => {
    assert.strictEqual(formatSavings(30, 29), 'You save $1.00 (3%)');
});

test('REQ-13-S1-AC3: equal prices return an empty string', () => {
    assert.strictEqual(formatSavings(20, 20), '');
});

test('REQ-13-S1-AC3: oldPrice = 0 with equal prices returns an empty string', () => {
    assert.strictEqual(formatSavings(0, 0), '');
});

test('REQ-13-S1-AC3: oldPrice = 0 with a higher newPrice returns an empty string', () => {
    assert.strictEqual(formatSavings(0, 5), '');
});

test('REQ-13-S1-AC4: a raised price returns an empty string', () => {
    assert.strictEqual(formatSavings(20, 25), '');
});

test('REQ-13-S1-AC5: missing oldPrice throws naming oldPrice', () => {
    assert.throws(() => formatSavings(null, 20), (err) => /oldPrice is required/.test(err.message));
    assert.throws(() => formatSavings(undefined, 20), (err) => /oldPrice is required/.test(err.message));
});

test('REQ-13-S1-AC5: missing newPrice throws naming newPrice', () => {
    assert.throws(() => formatSavings(25, null), (err) => /newPrice is required/.test(err.message));
    assert.throws(() => formatSavings(25, undefined), (err) => /newPrice is required/.test(err.message));
});

test('REQ-13-S1-AC5: non-finite oldPrice throws naming oldPrice', () => {
    assert.throws(() => formatSavings('10', 20), (err) => /oldPrice must be a finite number/.test(err.message));
    assert.throws(() => formatSavings(NaN, 20), (err) => /oldPrice must be a finite number/.test(err.message));
    assert.throws(() => formatSavings(Infinity, 20), (err) => /oldPrice must be a finite number/.test(err.message));
});

test('REQ-13-S1-AC5: non-finite newPrice throws naming newPrice', () => {
    assert.throws(() => formatSavings(25, '10'), (err) => /newPrice must be a finite number/.test(err.message));
    assert.throws(() => formatSavings(25, NaN), (err) => /newPrice must be a finite number/.test(err.message));
    assert.throws(() => formatSavings(25, Infinity), (err) => /newPrice must be a finite number/.test(err.message));
});

test('REQ-13-S1-AC5: negative oldPrice throws naming oldPrice', () => {
    assert.throws(() => formatSavings(-1, 20), (err) => /oldPrice must not be negative/.test(err.message));
});

test('REQ-13-S1-AC5: negative newPrice throws naming newPrice', () => {
    assert.throws(() => formatSavings(25, -1), (err) => /newPrice must not be negative/.test(err.message));
});
