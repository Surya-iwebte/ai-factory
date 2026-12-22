const test = require('node:test');
const assert = require('node:assert');
const celsiusToFahrenheit = require('../utils/celsiusToFahrenheit');

test('REQ-1-S1-AC3: celsiusToFahrenheit(0) returns 32', () => {
    assert.strictEqual(celsiusToFahrenheit(0), 32);
});

test('REQ-1-S1-AC4: celsiusToFahrenheit(100) returns 212', () => {
    assert.strictEqual(celsiusToFahrenheit(100), 212);
});

test('rejects non-numeric input', () => {
    assert.throws(() => {
        celsiusToFahrenheit('not a number');
    }, {
        name: 'TypeError',
        message: 'Input must be a number'
    });
});
