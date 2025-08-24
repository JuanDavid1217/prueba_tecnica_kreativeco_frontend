<template>
  <div class='container'>
    <section>
      <form @submit.prevent="handleLogin">
        <div class='title'>Inicio de sesion</div>
        <input v-model.trim='email' placeholder='email' required/>
        <input v-model.trim='password' type='password' placeholder='contraseña' required/>
        <button type='submit'>Entrar</button>
      </form>
    </section>
  </div>
</template>

<script>
  import { post } from '@/services/generalService';

  export default {
    name: 'LoginView',
    data() {
      return {
        email: '',
        password: ''
      };
    },
    methods: {
      async handleLogin() {
        const response = await post('/login', { email: this.email, password: this.password });
        if(response?.status==200 && response?.data && response.data?.token){
          const data = response.data
          localStorage.setItem('token', data.token)
          localStorage.setItem('name', data.data.name)
          localStorage.setItem('last_name', data.data.last_name)
          localStorage.setItem('role', data.data.role)
          this.$router.push('/')
        }
      }
    }
  };
</script>

<style scoped>
  section {
    height: 100vh;
    background-color: #20b8d8;
    background: linear-gradient(to bottom right, #adedeb, #2099d8);
    display: flex;
    justify-content: center;
    align-items: center;
  }

  form {
    background-color: #f4efed;
    border-radius: 5px;
    padding: 2%;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  input {
    padding: 5px;
    border-radius: 5px;
    border: none;
  }

  input:focus {
    outline: none;
  }

  button {
    align-self: flex-center;
    background-color: #20b8d8;
    color: white;
    padding: 10px;
    border-radius: 5px;
    border: none;
    font-weight: bold; 
  }

  button:hover{
    background-color: #2099d8;
  }


  .title {
    display: flex;
    justify-content: center;
    font-size: large;
    font-weight: bold;
  }

</style>