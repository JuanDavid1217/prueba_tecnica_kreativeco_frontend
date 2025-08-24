<template>
  <div class="container">
    <div class="area">
      <h1>Usuarios</h1>
      <TableComponent :columnNames="columnNames" :data="data" :role="role" @remove="deleteUser" @open="openModal"/>
      <button v-if="isAuth(role, 3)" @click="openModal(0)" class="create-button">Nuevo</button>
    </div>
    <UserFormComponent :active="isModalActive" :option="modalOption" :user="user" @close="closeModal" @new="createUser" @update="updateUser"/>
  </div>
</template>

<script>
  import TableComponent from '@/components/TableComponent'
  import UserFormComponent from '@/components/UserFormComponent'
  import {isAuth, get, post, put, deleteRecord, navigationError} from '@/services/generalService'

  export default {
    name: 'UserView',
    data() {
      return {
        columnNames: ['Id', 'Nombre', 'Apellido', 'Email', 'Rol'],
        data: [],
        role: '',
        isModalActive: false,
        modalOption: 0,
        user: {
        }
      }
    },
    async mounted () {
      await this.getData()
    },
    methods: {
      isAuth,
      async getData(){
        const token = localStorage.getItem('token')??''
        const response = await get('/users', token)
        if (response?.status==200 && response?.data && Array.isArray(response.data)) {
          this.data = response.data
          this.role = localStorage.getItem('role')??''
        }else{
          navigationError(response, this.$router)
        }
      },
      async deleteUser(id){
        const flag = window.confirm(`¿Estás seguro de eliminar el usuario con id: ${id}`)
        if (flag) {
          const token = localStorage.getItem('token')??''
          const response = await deleteRecord(`/users/${id}`, token)
          if (response?.status==204) {
            window.alert('Usuario eliminado exitosamente.')
            await this.getData()
          }else{
            navigationError(response, this.$router)
          }
        }
      },
      async updateUser(id, newUser){
        const token = localStorage.getItem('token')??''
        const response = await put(`/users/${id}`, newUser, token)
        if (response?.status==204) {
          window.alert('Usuario actualizado exitosamente.')
          this.closeModal()
          await this.getData()
        }else{
          navigationError(response, this.$router)
        }
      },
      async createUser(newUser){
        const token = localStorage.getItem('token')??''
        const response = await post('/users', newUser, token)
        if (response?.status==201) {
          window.alert('Usuario creado exitosamente.')
          this.closeModal()
          await this.getData()
        }else{
          navigationError(response, this.$router)
        }
      },
      openModal(option, user){
        if (!this.isModalActive) {
          this.modalOption=option
          this.user=user
          this.isModalActive = true
        }
      },
      closeModal(){
        if (this.isModalActive) {
          this.isModalActive = false
        }
      }
    },
    components:{
      TableComponent,
      UserFormComponent
    }
  }
</script>

<style scoped>
  
  .area{
    height: auto;
    width: 100%;
    padding: 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  h1 {
    margin-bottom: 5%;
  }

  button {
    margin-top: 3%;
    font-weight: bold;
    font-size: large;
    border:none;
    border-radius: 5px;
    color: white;
    padding: 10px;
  }

</style>