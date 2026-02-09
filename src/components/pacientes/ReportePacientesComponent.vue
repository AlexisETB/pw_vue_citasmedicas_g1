<template>
  <div class="Reporte-Pacientes">
    <h2>Reporte de Pacientes</h2>
    <div class="Button-reporte"><button class="Rep" @click="consultarPacientes">Reporte</button></div>
    <table>
        <thead>
            <tr>
                <th>Id</th>
                <th>Nombre</th>
                <th>Apellido</th>
                <th>Género</th>
                <th>Fecha de Nacimiento</th>
                <th>Email</th>
                <th>Telefono</th>
                <th>Citas</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="Pacientes in arreglo" :key="Pacientes.id">
                <td>{{ Pacientes.id }}</td>
                <td>{{ Pacientes.name }}</td>
                <td>{{ Pacientes.apellido}}</td>
                <td>{{ Pacientes.genero }}</td>
                <td>{{ Pacientes.fechaNac }}</td>
                <td>{{ Pacientes.email }}</td>
                <td>{{ Pacientes.telefono }}</td>
                <td><router-link to="/pacientes"><button>Citas</button></router-link></td>
            </tr>
        </tbody>
    </table>
  </div>
</template>

<script>
import { consultarPacientesFacade } from '@/clients/ApiClient';
export default {
    data(){
        return{
            arreglo : []
        }
    },
    methods: {
        async consultarPacientes(){
            const resultado = await consultarPacientesFacade();
            console.log(resultado)
            this.arreglo = resultado;
        }
    }
}
</script>

<style scoped>
table{
    
    border-collapse: collapse;
    background: rgb(229, 247, 255);
}
 thead,tbody{
    align-content: center;
 }
 th,td{
    border: solid 1px black;
 }
 .Reporte-Pacientes {
    display: flex;
    flex-direction: column;
    justify-content: center;
    font-family: 'Times New Roman', Times, serif;

 }
 .Button-reporte{
    margin-bottom: 10px;
    display: flex;
    justify-content: center;
 }
 .Rep{
    width: 80px;

 }
 button{
    background: skyblue;
    border-radius: 5px;
    width: 100%;
    height: 40px;
    
 }
 button:hover{
    background: rgb(86, 193, 235);
 }

</style>