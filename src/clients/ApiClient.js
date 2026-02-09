import axios from "axios";
import { obtenerTokenFacade } from "./AuthClient";
const BaseUrl = "http://localhost:8081/api/consultorio/v1.0"

let token = null;

const consultarToken = () =>{
    if(token){
        return token;
    }else{
        token = localStorage.getItem("token")
        return token;
    }
}
const consultarPacientes= async () => {
    const token = consultarToken();
    const data = axios.get(`${BaseUrl}/pacientes`, {headers : {Authorization : `Bearer ${token}`}}).then(r => r.data);
    return data;
}

const consultarMedicos = async () => {
    const data = axios.get(BaseUrl + "/medicos").then(r => r.data);
    return data;
}

const agregarPacientes = async (Paciente) => {
    const token = consultarToken();
    const data = axios.post(`${BaseUrl}/pacientes`,Paciente, {headers : {Authorization : `Bearer ${token}`}}).then(r => r.data);
    return data;
}


export const consultarPacientesFacade = async () =>{
    return await consultarPacientes();
}
export const consultarMedicosFacade = async () =>{
    return await consultarMedicos();
}
export const guardarPacientes = async (Paciente) =>{
    return await agregarPacientes(Paciente);
}