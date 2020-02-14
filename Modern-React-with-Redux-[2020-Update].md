# Seção 5, 6 e 7

## State
* Estados nunca devem ser atualizados com:

```javascript
this.state.stt = 'val';
```

Javascripript interpreta como inicialização do estado. É possível declarar um estado INICIALMENTE como:

```javascript
this.state = {stt: 'val'}
```

Ao fazer isso o compilador babel entende que o seguinte código foi digitado.

```javascript
constructor(props){
    super(props)
    this.state = {stt: 'val'}
}
```

 A partir desse ponto toda  vez que seja necessário atualizar o valor do estado, utilizar o metódo setState:

 ```javascript
setState(this.state: {stt: 'val'})
 ```

### Lifecycle

Ordem de execução do component.

1. contructor
2. render
3. componentDidMount
4. componentDidUpdate
5. componentWillUnmount

* O método render é ATUALIZADO várias vezes, evitar deixar metódos desnecessários no render.

* Por convenção não realizar chamada de APIs dentro do contrutor.

* Toda vez que o estado é atualizado o render é ativado e atualiza o component. 

* Lembrar que se pode usar no estado os props, **não esquecer** de referenciar os props no component.

Seja em component baseado em função:

```javascript
    const myComponet = props => {

    }
```

Ou no construtor de um component baseado em classes.

```javascript
class myComponent extends Component {

    constructor(props) {
        super(props)
```

