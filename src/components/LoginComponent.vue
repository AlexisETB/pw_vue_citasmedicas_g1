<template>
  <div class="Login">
        <h2>LOGIN</h2>
        <form action="">
            <label for="user">Usuario:</label>
            <input id="user" type="text" v-model="user">
            <label for="password">Contraseña:</label>
            <input id="password" type="password" v-model="password">
        </form>
        <div class="button-login" @click="login"><button>Iniciar Sesion</button></div>
        <div v-if="login" class="Message-login">{{ message }}</div>
  </div>
</template>

<script>
import { obtenerTokenFacade } from '@/clients/AuthClient';
export default {
    data(){
        return{
            user : '',
            password: '',
            message: '',
            loginState: false
        }
    },
    methods: {
        async login(){
            try{
                const token = await obtenerTokenFacade({user: this.user, password: this.password});
                if(token && token.accessToken){
                    localStorage.setItem("token", token.accessToken);
                    localStorage.setItem("estaAutenticado", true)
                    this.message = "Login Exitoso";
                    this.loginState = true;
                }else{
                    this.message = "Usuario o Contraseña Incorrectos";
                }
            }catch(error){
                this.message = "Error al Iniciar sesión";
            }
        }
    }

}
</script>
<style scoped>

</style>