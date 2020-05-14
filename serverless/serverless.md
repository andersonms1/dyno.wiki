# DinamoDB Modelagem

## Conceitos da tabela

[[imgs/tabela.png]]

**Tabela:** Composta de items.

**Items:** Composto por atributos. Podem diferir o tipo em uma mesma tabela.

**Atributos:** Valores dos atribuídos.

[[imgs/partition.png]]

[[imgs/sort.png]]

## Indexes secudárias

Permite consulta além de indexes primária. **Importante:** para consultas no DynamoDB.

* Reduz o preço. É feito menos consultas ao banco.

Existe dois tipos de indexes secundárias. 

* **Local Secondary Indexes(LSI):** Mesma partition key diferente sort key.

[[imgs/lsi.png]]


* **Global Secondary Indexes(GSI):** Com sort e partition keys diferentes das apresentadas na tabela?

[[imgs/gsi.png]]