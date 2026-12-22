const test = require('node:test');
const assert = require('node:assert');
const fahrenheitToCelsius = require('../utils/fahrenheitToCelsius');

test('REQ-1-S1-AC5: fahrenheitToCelsius(32) returns 0', () => {
    assert.strictEqual(fahrenheitToCelsius(32), 0);
});

test('REQ-1-S1-AC6: fahrenheitToCelsius(212) returns 100', () => {
    assert.strictEqual(fahrenheitToCelsius(212), 100);
});

test('rejects non-numeric input', () => {
    assert.throws(() => {
        fahrenheitToCelsius('not a number');
    }, {
        name: 'TypeError',
        message: 'Input must be a number'
    });
});