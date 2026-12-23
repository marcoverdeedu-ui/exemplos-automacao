// Zero é resposta. Vazio não é. Cada um aparece de um jeito na tela.
function mostra(valor, formata = (v) => v.toLocaleString('pt-BR')) {
  if (valor === null || valor === undefined || valor === '') return 'aguardando';
  const numero = Number(valor);
  return Number.isFinite(numero) ? formata(numero) : 'aguardando';
}

// Divisão com base vazia ou zero também não tem resposta.
function razao(parte, todo) {
  if (parte === null || parte === undefined || !todo) return null;
  return parte / todo;
}

module.exports = { mostra, razao };
