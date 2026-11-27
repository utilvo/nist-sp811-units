import assert from 'node:assert/strict';
import { convertUnit, areDimensionsCompatible, convertClinicalMolarToMgDl } from '../src/index.js';

assert.equal(convertUnit(1, 'ft', 'm'), 0.3048);
assert.equal(convertUnit(1, 'lb', 'kg'), 0.45359237);
assert.ok(Math.abs(convertUnit(100, 'degC', 'degF') - 212) < 1e-11);
assert.ok(Math.abs(convertUnit(-40, 'degC', 'degF') - (-40)) < 1e-11);
assert.equal(convertUnit(1, 'GiB', 'MiB'), 1024);
assert.equal(convertUnit(1, 'atm', 'Pa'), 101325);
assert.equal(areDimensionsCompatible('m', 'kg'), false);
assert.throws(() => convertUnit(10, 'm', 'kg'), /Dimensional mismatch/);
assert.ok(Math.abs(convertClinicalMolarToMgDl(5.5, 180.156) - 99.0858) < 1e-6);
console.log('ALL NIST SP 811 UNIT TESTS PASSED!');
