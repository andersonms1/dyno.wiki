const axios = require("axios");
getInfo = async () => {
  try {
    const response = await axios.request({
      url: "",
      method: "get",  
      baseURL: "https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=-15.755012,-47.893002&radius=1500&type=restaurant&key=[MY_KEY]",
      headers: {
        "Content-Type": "application/json"
      }

    });
    console.log(response.data.results);
    console.log(response);
    console.log()
    console.log()
    console.log()
    console.log("*********")
    // console.log({response.data.results});
  } catch (error) {
    console.log(error);
  }
};

const r = getInfo()