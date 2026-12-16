'use strict';

const { test } = require('node:test');
const assert = require('node:assert');

const concolor = require('../concolor.js');

const CODES = {
  b: '1',
  i: '3',
  u: '4',
  em: '1',
  error: '1;31',
  info: '1;32',
  warn: '1;33',
  debug: '1;34',
  success: '1;32',
  fail: '1;31',
  black: '30',
  red: '31',
  green: '32',
  yellow: '33',
  blue: '34',
  magenta: '35',
  cyan: '36',
  white: '37',
};

test('all methods apply their SGR codes', () => {
  for (const [method, codes] of Object.entries(CODES)) {
    const expected = `\x1b[${codes}mtest\x1b[0m`;
    assert.strictEqual(concolor[method]('test'), expected, method);
    assert.strictEqual(concolor[method]`test`, expected, method);
  }
});

test('theme accepts name and length keys', () => {
  const theme = concolor({ name: 'b', length: 'red' });
  assert.strictEqual(theme.name('x'), '\x1b[1mx\x1b[0m');
  assert.strictEqual(theme.length('x'), '\x1b[31mx\x1b[0m');
  const result = theme`${{ name: 'A' }} ${{ length: 'B' }}`;
  assert.strictEqual(result, '\x1b[1mA\x1b[0m \x1b[31mB\x1b[0m');
});

test('theme interpolates non-object values as-is', () => {
  const theme = concolor({ title: 'b' });
  assert.strictEqual(theme`Total: ${5}`, 'Total: 5');
  assert.strictEqual(theme`Hi ${'ab'}!`, 'Hi ab!');
  assert.strictEqual(theme`[${null}]`, '[]');
});
