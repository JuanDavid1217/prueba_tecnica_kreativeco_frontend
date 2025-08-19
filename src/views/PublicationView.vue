<template>
  <div class="container">
    <div class="area">
      <h1>Publicaciones</h1>
      <TableComponent :columnNames="columnNames" :data="data" :role="role" @remove="deletePublication"/>
      <button v-if="isAuth(role, 3)">Nuevo</button>
    </div>
  </div>
</template>

<script>
  import TableComponent from '@/components/TableComponent'
  import {isAuth, get, deleteRecord} from '@/services/generalService'

  export default {

    name: 'PublicationView',
    data() {
      return {
        columnNames: ['Id', 'Title', 'Description', 'Creation Date', 'User', 'Rol'],
        data: [],
        role: ''
      }
    },
    async mounted () {
      await this.getData()
    },
    methods: {
      get,
      deleteRecord,
      isAuth,
      manageResponseError(response){
        switch(response?.status){
          case 401:
            localStorage.clear()
            this.$router.push('/login')
            break
          case 403:
            window.alert('Permisos insuficientes')
            break
        }
      },
      async getData(){
        const token = localStorage.getItem('token')??''
        const response = await get('/publications', token)
        if (response?.status==200 && response?.data && Array.isArray(response.data)) {
          this.data = response.data
          this.role = localStorage.getItem('role')??''
        }else{
          this.manageResponseError(response)
        }
      },
      async deletePublication(id){
        const flag = window.confirm(`¿Estás seguro de eliminar la publicación con id: ${id}`)
        if (flag) {
          const token = localStorage.getItem('token')??''
          const response = await deleteRecord(`/publications/${id}`, token)
          if (response?.status==204) {
            window.alert('Publicacion eliminada exitosamente.')
            await this.getData()
          }else{
            this.manageResponseError(response)
          }
        }
      }
    },
    components:{
      TableComponent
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
    background-color: #34eb4c;
    padding: 10px;
  }

  button:hover {
    background-color: #08c721;
  }

</style>