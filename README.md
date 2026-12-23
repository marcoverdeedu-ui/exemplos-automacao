# Exemplos de automação

Quatro soluções pequenas para problemas que aparecem em quase toda automação. Cada pasta tem o código e o teste.

| Pasta | O problema | A ideia |
|---|---|---|
| [assinatura-webhook](assinatura-webhook) | Qualquer um pode chamar o seu webhook fingindo ser a Meta | Conferir a assinatura do pedido antes de ler o conteúdo |
| [trava-de-robo](trava-de-robo) | Dois robôs respondem um ao outro sem parar | Limitar respostas por contato em uma janela de tempo |
| [dado-ausente](dado-ausente) | O painel mostra zero quando não há dado | Escrever "aguardando" e só mostrar zero quando ele é real |
| [virgula-no-n8n](virgula-no-n8n) | Texto com vírgula quebra os parâmetros do nó Postgres do n8n | Trocar a vírgula na ida e devolver no banco |

## Como testar

Precisa do Node.js 18 ou mais novo. Não instala nada.

```bash
node --test
```

## Licença

MIT. Pode usar, mudar e vender. São exemplos para estudo: teste no seu caso antes de usar de verdade.

Vinicius | [Marco Verde](https://marcoverde.ia.br)
