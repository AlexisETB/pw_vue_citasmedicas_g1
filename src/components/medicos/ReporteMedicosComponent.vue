<template>
  <div class="Reporte-Medicos">
    <h2>Reporte Medicos</h2>
    <div class="Button-reporte"><button class="rep" @click="consultarMedicos">Reporte</button></div>
    <table>
        <thead>
            <tr>
                <th>Id</th>
                <th>Nombre</th>
                <th>Apellido</th>
                <th>Género</th>
                <th>Especialidad</th>
                <th>Email</th>
                <th>Telefono</th>
                <th>Citas</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="Medicos in array" :key="Medicos.id">
                <td>{{ Medicos.id }}</td>
                <td>{{ Medicos.name }}</td>
                <td>{{ Medicos.apellido }}</td>
                <td>{{ Medicos.genero }}</td>
                <td>{{ Medicos.email }}</td>
                <td>{{ Medicos.telefono}}</td>
                <td>{{ Medicos.especialidad}}</td>
                <td><button>Citas</button></td>
            </tr>
        </tbody>
    </table>
  </div>
</template>

<script>
import { consultarMedicosFacade } from '@/clients/ApiClient';
export default {
    data (){
        return{
            array : []
        }
    },
    methods: {
        async consultarMedicos () {
            const res = await consultarMedicosFacade();
            console.log(res)
            this.array = res;
        }
    }

}
</script>
<style scoped>
.Reporte-Medicos{
    display: flex;
    align-content: center;
    flex-direction: column;
    font-family: 'Times New Roman', Times, serif;
}
table{
    background: rgb(199, 238, 253);
    align-items: center;
    border-collapse: collapse;
}
th,td{
    border: solid 1px black;
}

.Button-reporte{
    align-content: center;
    margin-bottom: 10px;
}
.rep{
    width: 80px;
}
button{
    border-radius: 5px;
    width: 100%;
    height: 40px;
    background: skyblue;
}
button:hover{
    background: rgb(80, 196, 241);
}
</style>