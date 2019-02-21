
São módulos reutilizáveis de códigos, por exemplo queremos criar algo que seja reutilizável como um card, aí todas vezes que seja necessário utilizar basta chamar usar esse component.

```javascript
import React, { Component } from 'react';
class Dog extends Component {
   
    render(){      
        return (
            <div>                              
            </div>
        );
    }

}
```




Outros conceitos que tem grande importância trabalhando com components são:

 - estados
 - ciclo de vida
 - props

Estados podem ser abstraídos como objeto que guarda informações do component:

```javascript
  
state = {

	image: {
		name: "",
		url: "",
	},
	
	name: {
	}
}

```


Para acessá-lo basta usar:

```javascript
	this.state.name
```

E para definir um estado:

```javascript
this.setState({

	image_url: 'www.site.com.br/img.jpg'

})
```


```javascript
	this.setState({

		image : {
			name: 'Google',
			url: 'www.google.com'
		}
	})
```

Os métodos do ciclo de vida nos permitem acessar um component em um determinado momento, posicionado antes do método render do component:

```javascript
import React, { Component } from 'react';
class Dog extends Component {

	componentDidMount(){

		this.fetch_imgs(this.props.match.params.name)

	}   
   
    render(){      
        return (
            <div>                              
            </div>
        );
    }

}
```

Exemplo de uso :

Usar o próprio construtor:

```javascript
constructor(props) {
  super(props);
  // Don't call this.setState() here!
  this.state = { counter: 0 };
  this.handleClick = this.handleClick.bind(this);
}
```

Após o component ser montado:

```javascript
componentDidMount(){

this.fetch_imgs(this.props.match.params.name)

}
```
Após modificação
```javascript
componentDidUpdate(prevProps) {
  // Typical usage (don't forget to compare props):
  if (this.props.userID !== prevProps.userID) {
    this.fetchData(this.props.userID);
  }
}
```





