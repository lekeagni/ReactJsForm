import axios from "axios";

const Api =  axios.create({
    baseURL: "http://localhost:8090/products",
    headers: {
        "Content-Type": "application/json"
    },

  withCredentials: false, 
  
});

export default Api;