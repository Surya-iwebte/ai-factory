const kilometersToMeters = require('../utils/kilometersToMeters');

if (typeof test !== 'function') {
    global.test = (description, fn) => {
        try {
            fn();
            console.log(`\u001b[32m✓ ${description}\u001b[0m`);
        } catch (error) {
            console.error(`\u001b[31m✗ ${description}\u001b[0m`);
            console.error(error);
        }
    };
}

test('converts 1 kilometer to meters', () => {
    if (kilometersToMeters(1) !== 1000) throw new Error('Test failed!');
});

test('converts 5 kilometers to meters', () => {
    if (kilometersToMeters(5) !== 5000) throw new Error('Test failed!');
});
