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


## Modelando o "Fire airbnb"

### 1 Pensar nos casos de uso

* Pesquisar por localização
* Pesquisar informação de localização especifica
* Pesquisar o booking
* Reservar propriedade para um periodo
* Verificar o meu histórico de bookings

* Donos podem listar propiedades
* Podem adicionar novas proriedades

### 2 Padrões de acesso

[[imgs/entidade-relacionamento.png]]

#### Queries

* Pesquisar por localização
* Pesquisar propriedade por id
* Pesquisar propriedade bookings
* Pesquisar historico de bookings do usuário
* Pesquisar propriedades do proprietario 

#### Writes

* Registrar propriedade
* Alugar propriedade

### 3 Modelagem

[[imgs/modelagem.png]]

### 4 Repeat - Review - Repeat

## References

### [NoSQL Workbench for Amazon DynamoDB – Available in Preview](https://aws.amazon.com/pt/blogs/aws/nosql-workbench-for-amazon-dynamodb-available-in-preview/)

### [Documentation](https://docs.aws.amazon.com/dynamodb/index.html)

### [AWS re:Invent 2019: [REPEAT 1] Amazon DynamoDB deep dive: Advanced design patterns (DAT403-R1)](https://www.youtube.com/watch?v=6yqfmXiZTlM)

### [AWS re:Invent 2018: Amazon DynamoDB Under the Hood: How We Built a Hyper-Scale Database (DAT321)](https://www.youtube.com/watch?v=yvBR71D0nAQ&feature=youtu.be)
### [AWS re:Invent 2018: Amazon DynamoDB Deep Dive: Advanced Design Patterns for DynamoDB (DAT401)](https://www.youtube.com/watch?v=yvBR71D0nAQ&feature=youtu.be)