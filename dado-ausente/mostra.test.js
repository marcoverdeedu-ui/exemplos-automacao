const test = require('node:test');
const assert = require('node:assert');
const { mostra, razao } = require('./mostra');

test('zero de verdade aparece como zero', () => assert.equal(mostra(0), '0'));
test('sem dado aparece aguardando', () => {
  for (const v of [null, undefined, '', 'abc']) assert.equal(mostra(v), 'aguardando');
});
test('conta com base zero não inventa resultado', () => {
  assert.equal(mostra(razao(10, 0)), 'aguardando');
  assert.equal(razao(5, 10), 0.5);
});
