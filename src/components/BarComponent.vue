<template>
  <div class="menu">
    <section>
      <h1>{{name}}</h1>
      <br>
      <div class="role">Rol: {{role}}</div>
    </section>
    <section class="options">
      <div v-if="isAuth(role, 1)" @click="this.$router.push('/home')" :class="currentPage==1 ? 'selected-option' : 'option'">
        Inicio
      </div>
      <div v-if="isAuth(role, 2)" @click="this.$router.push('/users')" :class="currentPage==2 ? 'selected-option' : 'option'">
        Usuarios
      </div>
      <div v-if="isAuth(role, 2)" @click="this.$router.push('/publications')" :class="currentPage==3 ? 'selected-option' : 'option'">
        Publicaciones
      </div>
    </section>
    <section>
      <div class="close-button">
        <span @click="logout">Cerrar Sesion</span>
      </div>
    </section>
  </div>
</template>

<script>
  import {isAuth} from '@/services/generalService'
  
  export default {
    name: 'BarComponent',
    props: {
      role: {
        type: String,
        required: true
      },
      name: {
        type: String,
        required: true
      },
      currentPage: {
        type: Number,
        reuired: true
      }
    },
    methods: {
      logout(){
        localStorage.clear();
        this.$router.push('/login')
      },
      isAuth
    }
  }
</script>

<style scoped>
  .menu {
    height: 100%;
    background-color: #20b8d8;
    background: linear-gradient(to bottom right, #adedeb, #2099d8);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    padding: 20px 0;
  }

  .role, .close-button {
    font-size: small;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .close-button{
    font-weight: bold;
    color: white;
  }

  .close-button:hover {
    text-decoration: underline;
  }

  .options {
    height: 80%;
    width: 100%;
  }

  .option, .selected-option {
    padding: 5% 10%;
  }

  .option:hover {
    background-color: #2099d8;
  }

  .selected-option {
    background-color: #2099d8;
  }

</style>