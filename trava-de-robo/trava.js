// Limita quantas respostas automáticas um mesmo contato recebe em uma janela de tempo.
// Serve para o caso de um robô responder outro robô sem parar.
function criaTrava({ limite = 10, janelaMs = 60 * 60 * 1000 } = {}) {
  const contatos = new Map();
  return {
    podeResponder(contato, agora = Date.now()) {
      const recentes = (contatos.get(contato) || []).filter((t) => agora - t < janelaMs);
      const pode = recentes.length < limite;
      if (pode) recentes.push(agora);
      contatos.set(contato, recentes);
      return pode;
    },
  };
}

module.exports = { criaTrava };
