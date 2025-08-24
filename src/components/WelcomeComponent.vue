<template>
  <div class="card">
    <h1>¡Bienvenido!</h1>
    <p>
      Las acciones que puedes realizar dependeran de tu rol:<br><br>
      Un rol <strong>BASICO</strong> solo puede <strong>ACCEDER</strong> al sistema.<br><br>
      Un rol <strong>MEDIO</strong> solo puede <strong>CONSULTAR</strong> información.<br><br>
      Un rol <strong>MEDIO ALTO</strong> puede <strong>CONSULTAR</strong> y <strong>CREAR</strong> usuarios y publicaciones.<br><br>
      Un rol <strong>ALTO MEDIO</strong> puede <strong>CONSULTAR</strong>, <strong>CREAR</strong> y <strong>ACTUALIZAR</strong> usuarios y publicaciones.<br><br>
      Un rol <strong>ALTO</strong> puede <strong>CONSULTA</strong>, <strong>CREAR</strong>, <strong>ACTUALIZAR</strong> y <strong>ELIMINAR</strong> usuarios y publicaciones.
    </p>
  </div>
</template>

<style scoped>

  .card {
    background-color: #f4efed;
    border-radius: 10px;
    padding: 5%;
    height: auto;
    width: auto;
  }

  h1 {
    text-align: center;
    margin-bottom: 5%;
  }
</style>