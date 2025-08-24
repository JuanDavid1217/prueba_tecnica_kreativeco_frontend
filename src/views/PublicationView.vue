<template>
  <div class="container">
    <div class="area">
      <h1>Publicaciones</h1>
      <TableComponent :columnNames="columnNames" :data="data" :role="role" @remove="deletePublication" @open="openModal"/>
      <button v-if="isAuth(role, 3)" @click="openModal(0)" class="create-button">Nuevo</button>
    </div>
    <PublicationFormComponent :active="isModalActive" :option="modalOption" :publication="publication" @close="closeModal" @new="createPublication" @update="updatePublication"/>
  </div>
</template>

<script>
  import TableComponent from '@/components/TableComponent'
  import PublicationFormComponent from '@/components/PublicationFormComponent'
  import {isAuth, get, post, put, deleteRecord, navigationError} from '@/services/generalService'

  export default {

    name: 'PublicationView',
    data() {
      return {
        columnNames: ['Id', 'Titulo', 'Descripción', 'Fecha de Creación', 'Usuario', 'Rol'],
        data: [],
        role: '',
        isModalActive: false,
        modalOption: 0,
        publication: {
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
        const response = await get('/publications', token)
        if (response?.status==200 && response?.data && Array.isArray(response.data)) {
          this.data = response.data
          this.role = localStorage.getItem('role')??''
        }else{
          navigationError(response, this.$router)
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
            navigationError(response, this.$router)
          }
        }
      },
      async updatePublication(id, newPublication){
        const token = localStorage.getItem('token')??''
        const response = await put(`/publications/${id}`, newPublication, token)
        if (response?.status==204) {
          window.alert('Publicación actualizada exitosamente.')
          this.closeModal()
          await this.getData()
        }else{
          navigationError(response, this.$router)
        }
      },
      async createPublication(newPublication){
        const token = localStorage.getItem('token')??''
        const response = await post('/publications', newPublication, token)
        if (response?.status==201) {
          window.alert('Publicacion creada exitosamente.')
          this.closeModal()
          await this.getData()
        }else{
          navigationError(response, this.$router)
        }
      },
      openModal(option, publication){
        if (!this.isModalActive) {
          this.modalOption=option
          this.publication = publication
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
      PublicationFormComponent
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