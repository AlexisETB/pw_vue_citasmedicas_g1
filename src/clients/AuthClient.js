import axios from "axios";
const BaseURL = "http://localhost:8082/auth/token"
const obtenerToken = async ({user, password}) =>{
    const data = axios.get(`${BaseURL}?user=${user}&password=${password}`).then(r => r.data);
    return data;
}

export const obtenerTokenFacade = async ({user, password}) =>{
    return await obtenerToken({user, password});
}