const test = require('node:test');
const assert = require('node:assert/strict');
const { createAuthStateMachine, AUTH_EVENTS } = require('../utils/authStateMachine');

function machineDrivenBy(...events) {
    const machine = createAuthStateMachine();
    for (const event of events) {
        machine.apply(event);
    }
    return machine;
}

function assertInvalidTransition(result, expectedState, machine) {
    assert.ok(result && typeof result === 'object', 'apply must return an object');
    assert.ok(result.error && typeof result.error === 'object', 'a rejected transition must carry an error object');
    assert.equal(result.error.code, 'invalid_transition');
    assert.equal(typeof result.error.message, 'string');
    assert.ok(result.error.message.length > 0, 'error message must not be empty');
    assert.equal(
        Object.prototype.hasOwnProperty.call(result, 'state'),
        false,
        'a rejected transition must not return a state'
    );
    assert.equal(machine.getState(), expectedState, 'state must be unchanged after a rejected transition');
}

test('REQ-14-S1-AC1: a newly created machine is unauthenticated', () => {
    const machine = createAuthStateMachine();
    assert.equal(machine.getState(), 'unauthenticated');
});

test('REQ-14-S1-AC2: otp_verified is rejected from unauthenticated and the state is unchanged', () => {
    const machine = createAuthStateMachine();
    const result = machine.apply('otp_verified');
    assertInvalidTransition(result, 'unauthenticated', machine);
    assert.equal(machine.getState(), 'unauthenticated');
});

test('REQ-14-S1-AC3: otp_verified from otp_pending authenticates', () => {
    const machine = createAuthStateMachine();
    assert.deepEqual(machine.apply('otp_pending'), { state: 'otp_pending' });
    assert.deepEqual(machine.apply('otp_verified'), { state: 'authenticated' });
    assert.equal(machine.getState(), 'authenticated');
});

test('REQ-14-S1-AC4: challenge_expired from otp_pending expires the challenge', () => {
    const machine = createAuthStateMachine();
    machine.apply('otp_pending');
    assert.deepEqual(machine.apply('challenge_expired'), { state: 'expired' });
    assert.equal(machine.getState(), 'expired');
});

test('REQ-14-S1-AC5: an unknown event name is rejected from every state and leaves it unchanged', () => {
    const cases = [
        { machine: createAuthStateMachine(), state: 'unauthenticated' },
        { machine: machineDrivenBy('otp_pending'), state: 'otp_pending' },
        { machine: machineDrivenBy('otp_pending', 'otp_verified'), state: 'authenticated' },
        { machine: machineDrivenBy('otp_pending', 'challenge_expired'), state: 'expired' },
    ];
    for (const { machine, state } of cases) {
        const result = machine.apply('admin_login');
        assertInvalidTransition(result, state, machine);
    }
});

test('REQ-14-S1-AC5: known events are rejected from states that do not whitelist them', () => {
    const cases = [
        { machine: createAuthStateMachine(), state: 'unauthenticated', event: 'logout' },
        { machine: machineDrivenBy('otp_pending', 'otp_verified'), state: 'authenticated', event: 'otp_verified' },
        { machine: machineDrivenBy('otp_pending', 'challenge_expired'), state: 'expired', event: 'otp_pending' },
    ];
    for (const { machine, state, event } of cases) {
        const result = machine.apply(event);
        assertInvalidTransition(result, state, machine);
    }
});

test('REQ-14-S1-AC5: non-string events do not throw and are rejected', () => {
    for (const event of [undefined, null, 42, { event: 'otp_verified' }, ['otp_verified']]) {
        const machine = createAuthStateMachine();
        let result;
        assert.doesNotThrow(() => {
            result = machine.apply(event);
        });
        assertInvalidTransition(result, 'unauthenticated', machine);
    }
});

test('REQ-14-S1: the password path reaches authenticated only through a pending challenge', () => {
    const machine = createAuthStateMachine();
    assert.deepEqual(machine.apply('password_accepted'), { state: 'password_challenge_accepted' });
    assert.deepEqual(machine.apply('otp_pending'), { state: 'otp_pending' });
    assert.deepEqual(machine.apply('otp_verified'), { state: 'authenticated' });
    assert.equal(machine.getState(), 'authenticated');
});

test('REQ-14-S1: the passkey login path verifies before authenticating and fails back to unauthenticated', () => {
    const machine = createAuthStateMachine();
    assert.deepEqual(machine.apply('passkey_authentication_started'), { state: 'passkey_authentication_pending' });
    assert.deepEqual(machine.apply('passkey_verified'), { state: 'authenticated' });
    assert.equal(machine.getState(), 'authenticated');

    const failedMachine = machineDrivenBy('passkey_authentication_started');
    assert.deepEqual(failedMachine.apply('passkey_failed'), { state: 'unauthenticated' });
    assert.equal(failedMachine.getState(), 'unauthenticated');
});

test('REQ-14-S1: the passkey registration path returns to authenticated on success and failure', () => {
    const machine = machineDrivenBy('otp_pending', 'otp_verified');
    assert.deepEqual(machine.apply('passkey_registration_started'), { state: 'passkey_registration_pending' });
    assert.deepEqual(machine.apply('passkey_verified'), { state: 'authenticated' });

    const failedMachine = machineDrivenBy('otp_pending', 'otp_verified', 'passkey_registration_started');
    assert.deepEqual(failedMachine.apply('passkey_failed'), { state: 'authenticated' });
});

test('REQ-14-S1: logout from authenticated returns to unauthenticated', () => {
    const machine = machineDrivenBy('otp_pending', 'otp_verified');
    assert.deepEqual(machine.apply('logout'), { state: 'unauthenticated' });
    assert.equal(machine.getState(), 'unauthenticated');
});

test('REQ-14-S1: expired and failed are terminal states that reject every event', () => {
    const terminalMachines = [
        machineDrivenBy('otp_pending', 'challenge_expired'),
        machineDrivenBy('otp_pending', 'otp_failed'),
    ];
    for (const machine of terminalMachines) {
        const state = machine.getState();
        assert.ok(state === 'expired' || state === 'failed');
        for (const event of AUTH_EVENTS) {
            assertInvalidTransition(machine.apply(event), state, machine);
        }
        assert.equal(machine.getState(), state);
    }
});

test('REQ-14-S1: no single event applied to a fresh machine reaches authenticated', () => {
    for (const event of AUTH_EVENTS) {
        const machine = createAuthStateMachine();
        const result = machine.apply(event);
        assert.notEqual(
            result.state,
            'authenticated',
            `event '${event}' must not reach 'authenticated' from 'unauthenticated'`
        );
    }
});

test('REQ-14-S1: machines from separate createAuthStateMachine calls are independent', () => {
    const first = createAuthStateMachine();
    const second = createAuthStateMachine();
    first.apply('otp_pending');
    first.apply('otp_verified');
    assert.equal(first.getState(), 'authenticated');
    assert.equal(second.getState(), 'unauthenticated');
});
