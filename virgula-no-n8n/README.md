# Vírgula no nó Postgres do n8n

Em versões do nó Postgres do n8n, o campo **Query Parameters** recebe os valores em uma linha só e separa pela vírgula. Se o texto tem vírgula, ele é cortado em pedaços e cada parâmetro recebe o valor errado.

Eu encontrei isso na versão 1.64.3. Confira na sua.

**A saída:** antes do nó, trocar a vírgula por um caractere que ninguém digita, o de código 1. No banco, trocar de volta.

No nó Code, antes do Postgres:

```js
const { protege } = require('./virgula'); // no n8n, cole a função direto no nó
return [{ json: { texto: protege($json.texto) } }];
```

Na consulta:

```sql
insert into recado (texto) values (replace($1, chr(1), ','));
```
