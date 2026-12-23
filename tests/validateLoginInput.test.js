const test = require('node:test');
const assert = require('node:assert/strict');

const { validateLoginInput } = require('../utils/validateLoginInput');

test('REQ-7-S1-AC1: accepts a valid email and password', () => {
    const result = validateLoginInput({ email: 'user@example.com', password: 'secret123' });
    assert.equal(result.valid, true);
    assert.deepStrictEqual(result.errors, {});
});

test('REQ-7-S1-AC2: empty email maps to the required error', () => {
    const result = validateLoginInput({ email: '', password: 'secret123' });
    assert.equal(result.valid, false);
    assert.equal(result.errors.email, 'Email is required');
});

test('REQ-7-S1-AC3: malformed email maps to the format error', () => {
    const result = validateLoginInput({ email: 'not-an-email', password: 'secret123' });
    assert.equal(result.valid, false);
    assert.equal(result.errors.email, 'Enter a valid email address');
});

test('REQ-7-S1-AC4: short password maps to the length error', () => {
    const result = validateLoginInput({ email: 'user@example.com', password: 'short' });
    assert.equal(result.valid, false);
    assert.equal(result.errors.password, 'Password must be at least 8 characters');
});

test('edge case: missing email and undefined password yield both errors', () => {
    const result = validateLoginInput({});
    assert.equal(result.valid, false);
    assert.equal(result.errors.email, 'Email is required');
    assert.equal(result.errors.password, 'Password must be at least 8 characters');
});

test('edge case: calling with no argument does not throw', () => {
    const result = validateLoginInput();
    assert.equal(result.valid, false);
    assert.equal(result.errors.email, 'Email is required');
    assert.equal(result.errors.password, 'Password must be at least 8 characters');
});

test('edge case: email with surrounding whitespace is trimmed and accepted', () => {
    const result = validateLoginInput({ email: ' user@example.com ', password: 'secret123' });
    assert.equal(result.valid, true);
    assert.deepStrictEqual(result.errors, {});
});

test('edge case: password of exactly 8 characters is accepted', () => {
    const result = validateLoginInput({ email: 'user@example.com', password: '12345678' });
    assert.equal(result.valid, true);
    assert.deepStrictEqual(result.errors, {});
});

test('edge case: password spaces count because the password is not trimmed', () => {
    const result = validateLoginInput({ email: 'user@example.com', password: '  secret' });
    assert.equal(result.valid, true);
    assert.deepStrictEqual(result.errors, {});
});

test('edge case: valid email with invalid password reports no email error', () => {
    const result = validateLoginInput({ email: 'user@example.com', password: 'short' });
    assert.equal(result.valid, false);
    assert.equal(result.errors.email, undefined);
    assert.equal(result.errors.password, 'Password must be at least 8 characters');
});

test('edge case: both fields invalid at once report both exact errors', () => {
    const result = validateLoginInput({ email: 'not-an-email', password: 'short' });
    assert.equal(result.valid, false);
    assert.equal(result.errors.email, 'Enter a valid email address');
    assert.equal(result.errors.password, 'Password must be at least 8 characters');
});
