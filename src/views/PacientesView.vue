<template>
    <div class="Container">
        <div class="optionsPac">
            <button @click="confirmarReporte">Reporte Pacientes</button>
            <button @click="confirmarGuardar">Agregar Paciente</button>
        </div>
        <div class="Components-container">
            <div v-if="reporte"><ReportePacientesComponent/></div>
            <div v-if="guardar"><GuardarPacientesComponent/></div>
        </div>
    </div>
</template>

<script>
import ReportePacientesComponent from '@/components/pacientes/ReportePacientesComponent.vue';
import GuardarPacientesComponent from '@/components/pacientes/GuardarPacientesComponent.vue';
export default {
    data (){
        return {
            reporte: false,
            guardar: false,

        }
    },
    components: {
        ReportePacientesComponent,
        GuardarPacientesComponent
    },
    methods: {
        confirmarReporte(){
            if(this.reporte){
                this.guardar = false
            } else{
                this.guardar = false
                this.reporte = true
                
            }
        },
        confirmarGuardar(){
            if(this.guardar){
                this.reporte = false
            } else{
                this.reporte = false
                this.guardar = true
                
            }
        }
    }

}
</script>
<style scoped>
.optionsPac{
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-bottom: 20px;
}
button{
    background: rgb(199, 238, 253);
    border: solid 1px black;
    padding: 10px;
    font-family: 'Times New Roman', Times, serif;
    border-radius: 8px;
}
button:hover{
    background: rgb(229, 247, 255);
}
</style>