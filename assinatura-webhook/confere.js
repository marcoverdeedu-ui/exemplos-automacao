// Confere se o pedido veio mesmo da Meta.
// A Meta assina o corpo com o segredo do aplicativo e manda no cabeçalho X-Hub-Signature-256.
const crypto = require('node:crypto');

// corpo: o texto ou Buffer exatamente como chegou, antes de virar objeto
function assinaturaValida(corpo, cabecalho, segredo) {
  if (!segredo || typeof cabecalho !== 'string') return false;
  const esperado = 'sha256=' + crypto.createHmac('sha256', segredo).update(corpo).digest('hex');
  const a = Buffer.from(cabecalho), b = Buffer.from(esperado);
  // timingSafeEqual leva o mesmo tempo acertando ou errando, para não dar pista a quem tenta adivinhar
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

module.exports = { assinaturaValida };
