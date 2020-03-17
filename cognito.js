/*
Javascript
npm install --save-dev webpack json-loader
npm install --save amazon-cognito-identity-js

React Native
npm install --save amazon-cognito-identity-js
npm install -g react-native-cli
react-native link amazon-cognito-identity-js
*/

// import "cross-fetch/polyfill" 
require('cross-fetch/polyfill');

// import {CognitoUserPool, CognitoUserAttribute, CognitoUser}  from 'amazon-cognito-identity-js';

const  {
	CognitoUserPool,
	CognitoUserAttribute,
  CognitoUser,
  AuthenticationDetails, 
  CognitoUserSession
} = require('amazon-cognito-identity-js');


const POOL_DATA = {
  UserPoolId: '???',
  ClientId: process.env.AWS_CLIENT_ID
}

const userPool = new CognitoUserPool(POOL_DATA);
/*
const emailAttribute = {
  Name: 'email',
  Value: 'andersoonn.ams@gmail.com'
}

const attrList = []

attrList.push(new CognitoUserAttribute(emailAttribute))


//Signup user
userPool.signUp('andersoonn.ams@gmail.com', 'password123', attrList, null, (err, result) => {
  if (err) {
    console.log(err)
    console.log(Error)
    return new Error;
  }

  console.log(result.user)
})
*/

// Confirm user
/*
const userData = {
  Username: 'andersoonn.ams@gmail.com',
  Pool: userPool
}

const cognitoUser = new CognitoUser(userData)
cognitoUser.confirmRegistration('787901', true, (err, result) => {
  if (err){
    console.log(err)
    return new Error('Não foi possível confirmar usuário');
  }
})

*/

const authData = {
  Username: 'andersoonn.ams@gmail.com',
  Password: 'password123'
}

const authDetails = new AuthenticationDetails(authData)

const userData = {
  Username: 'andersoonn.ams@gmail.com',
  Pool: userPool
}

const cognitoUser = new CognitoUser(userData)
/*
 pool - > app clients - >show details -> Enable username-password (non-SRP) flow for app-based authentication (USER_PASSWORD_AUTH)
*/
cognitoUser.authenticateUser(authDetails, {
  onSuccess(result){
    console.log(result)
    console.log()
    console.log(userPool.getCurrentUser())
  },
  onFailure(err){
    console.log(err)
  }
})
console.log('\x1b[31m', 'teste')

// console.log(userPool.getCurrentUser())

