const assert = require('assert');
const metersToKilometers = require('../utils/metersToKilometers');

assert.strictEqual(metersToKilometers(1000), 1);
assert.strictEqual(metersToKilometers(500), 0.5);
