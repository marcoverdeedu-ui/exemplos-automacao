const test = require('node:test');
const assert = require('node:assert');
const { criaTrava } = require('./trava');

test('para de responder no limite', () => {
  const t = criaTrava({ limite: 3, janelaMs: 1000 });
  assert.deepEqual([0, 1, 2, 3].map((n) => t.podeResponder('a', n)), [true, true, true, false]);
});
test('volta a responder quando a janela passa', () => {
  const t = criaTrava({ limite: 1, janelaMs: 1000 });
  t.podeResponder('a', 0);
  assert.equal(t.podeResponder('a', 999), false);
  assert.equal(t.podeResponder('a', 1000), true);
});
test('um contato não atrapalha o outro', () => {
  const t = criaTrava({ limite: 1, janelaMs: 1000 });
  t.podeResponder('a', 0);
  assert.equal(t.podeResponder('b', 0), true);
});
