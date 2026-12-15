const test = require('node:test');
const assert = require('node:assert');
const { SERVICE } = require('../src/index');

test('service name is set', () => {
  assert.strictEqual(SERVICE, 'user-service');
});
