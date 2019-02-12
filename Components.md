São módulos reutilizáveis de códigos, por exemplo queremos criar algo que seja reutilizável tipo um card, aí todas vezes que seja necessário utilizar basta chamar esse component

Tá eu sei isso não é nada fácil de entender com essa supeer explicação, esse é o tipo de coisa que é melhor explicado com um exemplo. 

```javascript
import React, { Component } from 'react';
import axios from 'axios';

import DogList from './DogList'


class Dog extends Component {
    
 

    render(){

        // console.log(this.state.dogs)

        return (
            <div>
                <h1>
                    Hello, Friend
                </h1>
                {console.log(this.state.dogs)}
                {Object.keys(this.state.dogs).map((dog, index) => 
                <DogList key={index} breed={dog}/>)}
                {/* <img src={this.state.image_url} alt={this.props.breed}/> */}
            </div>
        );
    }

}
```


export default Dog;