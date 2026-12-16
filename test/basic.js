'use strict';

const { test } = require('node:test');
const assert = require('node:assert');

const concolor = require('../concolor.js');

const THEME = concolor({ caption: 'b,white', link: 'u,yellow' });

const EXAMPLES = [
  [
    'italic black on green',
    () => concolor`Hello ${'World'}(i,black/green) end`,
    'Hello \x1b[3;30;42mWorld\x1b[0m end',
  ],
  [
    'blue color',
    () => concolor`Hello ${'World'}(blue) blue`,
    'Hello \x1b[34mWorld\x1b[0m blue',
  ],
  [
    'on red background',
    () => concolor`Hello ${'World'}(/red) on red`,
    'Hello \x1b[41mWorld\x1b[0m on red',
  ],
  [
    'bold white on yellow',
    () => concolor`Hello ${'World'}(white/yellow,b)`,
    'Hello \x1b[37;43;1mWorld\x1b[0m',
  ],
  [
    'bold italic',
    () => concolor`Hello ${'World'}(b,i) bold italic`,
    'Hello \x1b[1;3mWorld\x1b[0m bold italic',
  ],
  [
    'bold on blue background',
    () => concolor`Hello ${'World'}(b,/blue)`,
    'Hello \x1b[1;44mWorld\x1b[0m',
  ],
  [
    'bold underline yellow',
    () => concolor`Hello ${'World'}(b,u,yellow)`,
    'Hello \x1b[1;4;33mWorld\x1b[0m',
  ],
  [
    'blue underline',
    () => concolor`Hello ${'World'}(blue,u) (x)`,
    'Hello \x1b[34;4mWorld\x1b[0m (x)',
  ],
  [
    'bold black on green',
    () => concolor`Hello ${'World'}(b,black/green)`,
    'Hello \x1b[1;30;42mWorld\x1b[0m',
  ],
  [
    'all ANSI styles',
    () =>
      concolor`${1}(b)${2}(f)${3}(i)${4}(u)${5}(l)${6}(h)${7}(n)${8}(c)${9}(s)`,
    [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `\x1b[${n}m${n}\x1b[0m`).join(''),
  ],
  [
    'several interpolations, one unstyled',
    () =>
      concolor`on ${'host'}(black/white) to ${'SERVER'}(n,b,red) ${'abc'} end`,
    'on \x1b[30;47mhost\x1b[0m to \x1b[7;1;31mSERVER\x1b[0m abc end',
  ],
  [
    'tag factory as template tag',
    () => concolor('b,yellow/red')`test1 ${'text2'} text3`,
    '\x1b[1;33;41mtest1 text2 text3\x1b[0m',
  ],
  [
    'tag factory as function',
    () => concolor('b,yellow/red')('test1'),
    '\x1b[1;33;41mtest1\x1b[0m',
  ],
  [
    'tag factory ignores extra arguments',
    () => concolor('red', 'ignored')('test1'),
    '\x1b[31mtest1\x1b[0m',
  ],
  [
    'theme as template tag',
    () =>
      THEME`${{ caption: 'Caption' }} and ${{ link: 'http://metarhia.com' }}`,
    '\x1b[1;37mCaption\x1b[0m and \x1b[4;33mhttp://metarhia.com\x1b[0m',
  ],
  [
    'theme as functions',
    () => THEME.caption('Caption'),
    '\x1b[1;37mCaption\x1b[0m',
  ],
];

test('styling examples', async (t) => {
  for (const [name, render, expected] of EXAMPLES) {
    await t.test(name, () => {
      assert.strictEqual(render(), expected);
    });
  }
});

test('styled values of any type', () => {
  const object = { key: 'value' };
  const fn = () => 'function';
  const values = ['', 123, true, false, null, undefined, object, [1, 2, 3], fn];
  for (const value of values) {
    const result = concolor`Value: ${value}(red)`;
    assert.strictEqual(result, `Value: \x1b[31m${value}\x1b[0m`);
  }
});
