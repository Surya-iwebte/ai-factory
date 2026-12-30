'use strict';

const AUTH_STATES = Object.freeze([
    'unauthenticated',
    'password_challenge_accepted',
    'otp_pending',
    'authenticated',
    'passkey_registration_pending',
    'passkey_authentication_pending',
    'expired',
    'failed',
]);

const AUTH_EVENTS = Object.freeze([
    'password_accepted',
    'otp_pending',
    'otp_verified',
    'otp_failed',
    'challenge_expired',
    'passkey_registration_started',
    'passkey_authentication_started',
    'passkey_verified',
    'passkey_failed',
    'logout',
]);

// Whitelisted transitions per state. 'expired' and 'failed' are terminal, and
// 'authenticated' is only reachable from a pending challenge state.
const TRANSITIONS = Object.freeze({
    unauthenticated: Object.freeze({
        password_accepted: 'password_challenge_accepted',
        otp_pending: 'otp_pending',
        passkey_authentication_started: 'passkey_authentication_pending',
    }),
    password_challenge_accepted: Object.freeze({
        otp_pending: 'otp_pending',
    }),
    otp_pending: Object.freeze({
        otp_verified: 'authenticated',
        otp_failed: 'failed',
        challenge_expired: 'expired',
    }),
    authenticated: Object.freeze({
        logout: 'unauthenticated',
        passkey_registration_started: 'passkey_registration_pending',
    }),
    passkey_registration_pending: Object.freeze({
        passkey_verified: 'authenticated',
        passkey_failed: 'authenticated',
        challenge_expired: 'expired',
    }),
    passkey_authentication_pending: Object.freeze({
        passkey_verified: 'authenticated',
        passkey_failed: 'unauthenticated',
        challenge_expired: 'expired',
    }),
    expired: Object.freeze({}),
    failed: Object.freeze({}),
});

function hasOwn(object, key) {
    return Object.prototype.hasOwnProperty.call(object, key);
}

function describeEvent(event) {
    try {
        return String(event);
    } catch (error) {
        // Exotic values (e.g. revoked proxies) can throw in String(); never
        // let building the error message throw out of apply().
        return typeof event;
    }
}

function invalidTransition(event, currentState) {
    return {
        error: {
            code: 'invalid_transition',
            message: `Invalid transition: event '${describeEvent(event)}' is not allowed from state '${currentState}'`,
        },
    };
}

function createAuthStateMachine() {
    let state = 'unauthenticated';

    return {
        getState() {
            return state;
        },
        apply(event) {
            const currentState = state;
            // Own-property check so inherited keys like 'constructor' or
            // '__proto__' can never be used as transition events.
            if (typeof event === 'string' && hasOwn(TRANSITIONS[currentState], event)) {
                state = TRANSITIONS[currentState][event];
                return { state };
            }
            return invalidTransition(event, currentState);
        },
    };
}

module.exports = { createAuthStateMachine, AUTH_STATES, AUTH_EVENTS, TRANSITIONS };
