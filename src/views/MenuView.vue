<template>
  <div class='container'>
    <div class='principal'>
      <section class="sidebar">
        <BarComponent :role="role" :name="name" :currentPage="currentPage.value"/>
      </section>
      <section class="content">
        <router-view/>
      </section>
    </div>
  </div>
</template>

<style scoped>
  .principal {
    display: flex;
    height: 100%;
  }

  .sidebar {
    min-width: 200px;
    max-width: 20%;
  }

  .content {
    flex: 1;
  }
</style>

<script>
  import BarComponent from '@/components/BarComponent.vue'
  import {currentPage} from '@/services/generalService'

  export default {
    name: 'MenuView',
    data() {
      return {
        role: '',
        name: ''
      }
    },
    mounted() {
      this.role=localStorage.getItem('role')??''
      this.name=localStorage.getItem('name')??''
    },
    computed: {
      currentPage(){
        return currentPage
      }
    },
    components: {
      BarComponent
    }
  }
</script>