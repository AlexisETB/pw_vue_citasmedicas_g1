<template>
  <div class="">
    <h2>Guardar Paciente</h2>
    <div class="button-guardar"><button @click="guardar" class="Guardar">Guardar</button></div>
    <div class="formulario">
        <form action="">
        <label for="id_name">Nombre:</label>
        <input id="id_name" type="text" v-model="nombre">
        <label for="id_apellido">Apellido:</label>
        <input id="id_apellido" type="text" v-model="apellido">
        <label for="id_genero">Genero:</label>
        <input id="id_genero" type="text" v-model="genero">
        <label for="id_fechaNac">Fecha de Nacimiento:</label>
        <input id="id_fechaNac" type="date" v-model="fechaNac">
        <label for="id_email">Email:</label>
        <input id="id_email" type="text" v-model="email">
        <label for="id_telefono">Telefono:</label>
        <input id="id_telefono" type="text" v-model="telefono">
    </form>
    </div>
  </div>
</template>

<script>
import { guardarPacientes } from '@/clients/ApiClient';
export default {
    data(){
        return{
            nombre: '',
            apellido: '',
            genero: '',
            fechaNac : '',
            email: '',
            telefono: '',
        }
    },
    methods: {
        async guardar(){
            try{
                const pacienteNuevo = {
                    name : this.nombre,
                    apellido: this.apellido,
                    genero: this.genero,
                    fechaNac : this.fechaNac,
                    email: this.email,
                    telefono: this.telefono,
                };
                const res = guardarPacientes(pacienteNuevo);
                console.log('Estudiante guardado' + res);
            }catch(error){
                console.log('Error', error);
            }
        }
    }
}
</script>
<style scoped>
.Container{
    font-family: 'Times New Roman', Times, serif;
    display: flex;
    align-items: center;
    flex-direction: column;
}
.formulario{
    margin-left: 25%;
    width: 50%;
}
form{
    display: flex;
    align-items: center;
    flex-direction: column;
    background: rgb(229, 247, 255);
    border: solid 1px black
}
label, input{
    margin-bottom: 5px;
    width: 80%;
    height: 20px;
}
label{
    margin-top: 5px;
    display: flex;
    justify-content: flex-start;
}
.button-guardar{
    margin-bottom: 10px;
    display: flex;
    justify-content: center;
}
button{
    background: skyblue;
    border-radius: 5px;
    width: 80px;
    height: 40px;
 }
 button:hover{
    background: rgb(86, 193, 235);
 }
</style>