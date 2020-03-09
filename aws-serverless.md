# Aws-Serveless

## API Gateway

### Requições com axios

```javascript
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
      data: JSON.stringify({key1: 'sdfa'
      , key2: 'sdfsdf'})

    });
    console.log(response);
  } catch (error) {
    console.log(error);
  }
};
```



