const crypto = require('crypto');

const DEFAULT_TTL_MINUTES = 30;
const MS_PER_MINUTE = 60000;

function createSessionService({ clock = () => Date.now(), ttlMinutes = DEFAULT_TTL_MINUTES } = {}) {
    if (typeof clock !== 'function') {
        throw new TypeError('clock must be a function');
    }
    if (typeof ttlMinutes !== 'number' || !Number.isFinite(ttlMinutes) || ttlMinutes <= 0) {
        throw new TypeError('ttlMinutes must be a positive finite number');
    }

    // Opaque token -> { userId, createdAt, expiresAt }; no timers, expiry is checked lazily.
    const sessions = new Map();

    function createSession(userId) {
        if (typeof userId !== 'string' || userId.length === 0) {
            throw new TypeError('userId must be a non-empty string');
        }
        const createdAt = clock();
        const token = crypto.randomBytes(32).toString('hex');
        sessions.set(token, {
            userId,
            createdAt,
            expiresAt: createdAt + ttlMinutes * MS_PER_MINUTE
        });
        return token;
    }

    async function requireSession(token) {
        if (typeof token !== 'string' || token.length === 0) {
            return { error: { code: 'unauthorized', message: 'Authentication required' } };
        }
        const record = sessions.get(token);
        if (!record) {
            return { error: { code: 'unauthorized', message: 'Authentication required' } };
        }
        if (clock() >= record.expiresAt) {
            sessions.delete(token);
            return { error: { code: 'session_expired', message: 'Session expired' } };
        }
        return { userId: record.userId };
    }

    function logout(token) {
        sessions.delete(token);
    }

    return { createSession, requireSession, logout };
}

module.exports = { createSessionService };
