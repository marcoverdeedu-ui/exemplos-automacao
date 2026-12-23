const SINAL = String.fromCharCode(1);
const protege = (texto) => String(texto ?? '').split(',').join(SINAL);
const devolve = (texto) => String(texto ?? '').split(SINAL).join(','); // o mesmo que replace($1, chr(1), ',') no banco
module.exports = { protege, devolve };
