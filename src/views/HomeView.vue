<template>
  <div class="container">
    <div class="area">
      <WelcomeComponent/>
    </div>
  </div>
</template>

<script>
  import WelcomeComponent from '@/components/WelcomeComponent'

  export default {
    name: 'HomeView',
    components: {
      WelcomeComponent
    }
  }
</script>

<style scoped>
  .container{
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .area{
    height: auto;
    width: 100%;
    padding: 10px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
</style>