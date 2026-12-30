const test = require('node:test');
const assert = require('node:assert');
const { createSessionService } = require('../utils/sessionService');

test('REQ-14-S2-AC1: requireSession resolves to the owning userId for a created token', async () => {
    let now = 1700000000000;
    const clock = () => now;
    const service = createSessionService({ clock, ttlMinutes: 30 });

    const token = service.createSession('user-123');
    assert.strictEqual(typeof token, 'string');
    assert.ok(token.length > 0);
    assert.deepStrictEqual(await service.requireSession(token), { userId: 'user-123' });

    const otherToken = service.createSession('user-456');
    assert.deepStrictEqual(await service.requireSession(otherToken), { userId: 'user-456' });

    assert.notStrictEqual(token, otherToken);
});

test('REQ-14-S2-AC2: requireSession rejects a token after logout was called with it', async () => {
    let now = 1700000000000;
    const clock = () => now;
    const service = createSessionService({ clock, ttlMinutes: 30 });

    const token = service.createSession('user-123');
    service.logout(token);

    const result = await service.requireSession(token);
    assert.strictEqual(result.error.code, 'unauthorized');
});

test('REQ-14-S2-AC3: requireSession rejects a token once the injected clock passes the TTL', async () => {
    let now = 1700000000000;
    const clock = () => now;
    const service = createSessionService({ clock, ttlMinutes: 30 });

    const token = service.createSession('user-123');
    now += 30 * 60 * 1000 + 1;

    const expired = await service.requireSession(token);
    assert.strictEqual(expired.error.code, 'session_expired');

    const purged = await service.requireSession(token);
    assert.strictEqual(purged.error.code, 'unauthorized');

    const freshToken = service.createSession('user-789');
    now += 29 * 60 * 1000;
    assert.deepStrictEqual(await service.requireSession(freshToken), { userId: 'user-789' });
});

test('REQ-14-S2-AC4: requireSession rejects unknown or malformed tokens as unauthorized', async () => {
    let now = 1700000000000;
    const clock = () => now;
    const service = createSessionService({ clock, ttlMinutes: 30 });

    for (const token of ['not-a-real-token', '', 'abc']) {
        const result = await service.requireSession(token);
        assert.strictEqual(result.error.code, 'unauthorized');
    }

    const nonString = await service.requireSession(null);
    assert.strictEqual(nonString.error.code, 'unauthorized');
});

test('createSession validates userId and reads the clock exactly once', () => {
    let now = 1700000000000;
    let clockCalls = 0;
    const clock = () => {
        clockCalls += 1;
        return now;
    };
    const service = createSessionService({ clock, ttlMinutes: 30 });

    assert.throws(() => service.createSession(''), TypeError);
    assert.throws(() => service.createSession(null), TypeError);
    assert.strictEqual(clockCalls, 0);

    const token = service.createSession('user-123');
    assert.strictEqual(clockCalls, 1);
    assert.match(token, /^[0-9a-f]{64}$/);
});

test('logout ignores unknown tokens and default options work with the real clock', async () => {
    const service = createSessionService({});

    assert.doesNotThrow(() => service.logout('never-issued-token'));
    assert.doesNotThrow(() => service.logout(''));

    const token = service.createSession('user-123');
    const result = await service.requireSession(token);
    assert.deepStrictEqual(result, { userId: 'user-123' });
    assert.ok(!JSON.stringify(result).includes(token));
});
