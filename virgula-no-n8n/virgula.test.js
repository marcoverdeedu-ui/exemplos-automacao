const test = require('node:test');
const assert = require('node:assert');
const { protege, devolve } = require('./virgula');

test('o texto protegido não tem vírgula', () => assert.equal(protege('a, b, c').includes(','), false));
test('volta igual ao que saiu', () => {
  for (const t of ['a, b, c', '', 'sem', '{"x":[1,2]}']) assert.equal(devolve(protege(t)), t);
});
