import axios from "./axios";


export const getCategories = (params) =>{
   return axios.get('/category/index',{params});
}

