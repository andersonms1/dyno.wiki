# Regex

## String contem string

Testa se uma string é contida em outra:

```javascript
const string = "all your base belong to us"

const regex = /base/;

const isExisting = regex.test(string) //true

```

## ^ $

O caractere ^ é indicado para sininalizar o inicio de uma string, até o caractere $

```javascript

const string = "base belong to us"

const regex = /^base$/;

const isExisting = regex.test(string) //true

```

## [a-z]

A string procurada so pode ser do tipo string(só  letras). E pode ser enfeitada com os operadores.

```javascript
const string = "my name is anderson and my age is 25"

const regex = /name is [a-z]/;

//Mais opcoes
const regex = /name is [a-z]+/;//one or more: name is anderson 
const regex = /name is [a-z]*/; //zero or more
const regex = /name is [a-z]{1,4}/; //1 ou mais caracteres

const string = "my name is Anderson and my age is 25"

const regex = /name is [a-zA-Z]/; //name is Anderson


```

## [0-9]

A string procurada so pode ser do tipo numerico(só numeros). E pode ser enfeitada com os operadores.


```javascript
const string = "my name is anderson and my age is 25"

const regex = /age is [a-z]/;

//Mais opcoes
const regex = /age is [0-9]+/;//one or more: age is 25
```





