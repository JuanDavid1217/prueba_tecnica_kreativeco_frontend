<template>
    <section>
        <div class="notFound-container">
            <h1> 404 </h1>
            <p>
                ¡Uy! La página que buscas no está aquí.
            </p>
            <button type="button" @click="this.$router.push('/home')">
                Volver a la Página principal
            </button>
        </div>
    </section>
</template>

<style scoped>
    section {
        height: 100vh;
        background-color: #20b8d8;
        background: linear-gradient(to bottom right, #adedeb, #2099d8);
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .notFound-container {
        text-align: center;
        background-color: #f4efed;
        padding: 20px;
        border-radius: 5px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    h1 {
        font-size: 5rem;
        color: #20b8d8;
    }

    p {
        font-size: 1.5rem;
        color: #333;
        margin-bottom: 20px;
    }

    button {
        background-color: #20b8d8;
        color: white;
        padding: 10px 20px;
        border-radius: 5px;
        font-weight: bold;
        border: none;
    }

    button:hover{
        background-color: #2099d8;
    }

</style>