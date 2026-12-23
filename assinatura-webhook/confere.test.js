const test = require('node:test');
const assert = require('node:assert');
const crypto = require('node:crypto');
const { assinaturaValida } = require('./confere');

const segredo = 'segredo-de-exemplo', corpo = '{"mensagem":"olá"}';
const certa = 'sha256=' + crypto.createHmac('sha256', segredo).update(corpo).digest('hex');

test('aceita a assinatura certa', () => assert.equal(assinaturaValida(corpo, certa, segredo), true));
test('recusa corpo alterado', () => assert.equal(assinaturaValida(corpo + ' ', certa, segredo), false));
test('recusa pedido sem assinatura', () => assert.equal(assinaturaValida(corpo, undefined, segredo), false));
test('recusa quando falta o segredo', () => assert.equal(assinaturaValida(corpo, certa, ''), false));
