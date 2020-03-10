# AWS-Serverless

## API Gateway

### Requições com axios

```javascript
// Lambda
const axios = require("axios");

postClinicInfo = async () => {
  try {
    const response = await axios.request({
      url: "dev/",
      method: "post",
      baseURL: "https://{APP_ID}.execute-api.sa-east-1.amazonaws.com/",
      headers: {
        "Content-Type": "application/json"
      },
      data: JSON.stringify({ key1: "sdfa", key2: "sdfsdf" })
    });
    console.log(response);
  } catch (error) {
    console.log(error);
  }
};
```

## DynamoDB

### SDK Javascript

[Documentação](https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/DynamoDB.html)

```javascript
const AWS = require("aws-sdk");
const dynamodb = new AWS.DynamoDB({
  region: "sa-east-1",
  apiVersion: "2012-08-10"
});

exports.handler = async event => {
  const params = {
    Item: {
      UserId: {
        S: "18"
      },
      Age: {
        N: "288"
      },
      Height: {
        N: "72"
      },
      Income: {
        N: "2500"
      },
      Event: {
        // S: "s__" + Object.entries(event["body-json"])
        S: event["body-json"]["key1"]
      }
    },
    TableName: "compare-yourself"
  };

  try {
    const data = await dynamodb.putItem(params).promise();
    console.log("Success");
    console.log(data);
    return event;
  } catch (err) {
    console.log("Failure", err.message);
    return;
    // there is no data here, you can return undefined or similar
  }
};
```

Não esquecer de colocar as permissões de acesso da função Lambda no [IAM](https://console.aws.amazon.com/iam/home?region=sa-east-1#/home).

## Cognito

Manage your user pool: Aplicações contidas na aplicação que não entreguem autenticadores externos como FB e Gmail.

Managed federated identities: Autenticadores externos

### Crate a user pool

A opção alias é importante deixar marcado caso seja necessário ser um identificador único.

Em **App clients** desabilitar **Generate client secret**. Se for uma aplicação acessado pelo o browser não é possível ocultar esse dado.

### Cognito auth flow

#### Tokens

**Identity token**: Mandado para o backend (API Gateway).

**Access token**: Mudar os próprios atributos de usuário.

**Refresh token**: Usado para ter acesso aos demais tokens.

### Cognito SDK

- [Conceito](https://docs.aws.amazon.com/pt_br/cognito/latest/developerguide/cognito-integrate-apps.html)

* [GIT](https://github.com/aws-amplify/amplify-js/tree/master/packages/amazon-cognito-identity-js)

- [QuickTutorial](https://docs.aws.amazon.com/pt_br/sdk-for-javascript/v2/developer-guide/loading-browser-credentials-cognito.html)

- [Documentation](https://docs.aws.amazon.com/AWSJavaScriptSDK/latest/AWS/CognitoIdentity.html)
