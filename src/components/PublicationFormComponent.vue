<template>
    <div v-if="active" class='background' @click.self="$emit('close')">
        <form @submit.prevent="handleSubmit">
            <h1>{{option==0 ? 'Nueva' : 'Actualizar'}} publicación.</h1>
            <input v-model.trim="title" placeholder='Titulo' required/>
            <input v-model.trim="description" placeholder='Descripción' required/>
            <div class="controls">
                <button class="create-button" value="create" v-if="option==0">Crear</button>
                <button class="update-button" value="update" v-else>Actualizar</button>
                <button class="cancel-button" type='button' @click="$emit('close')">Cancelar</button>
            </div>
        </form>
    </div>
</template>

<script>
    export default {
        name: 'PublicationFormComponent',
        props: {
            active: {
                type: Boolean,
                required: true
            },
            option: {
                type: Number,
                required: true
            },
            publication: {
                type: Object
            }
        },
        data() {
            return {
                title: '',
                description: ''
            }
        },
        methods: {
            handleSubmit(){
                const submittedButton = event.submitter
                const action = submittedButton.value
                if (action == 'create'){
                    this.createItem()
                }else if (action == 'update'){
                    this.updateItem()
                }
            },
            createItem(){
                const newPublication = {
                    title: this.title,
                    description: this.description
                }
                this.$emit('new', newPublication)
            },
            updateItem(){
                const newPublication = {
                    title: this.title,
                    description: this.description
                }
                this.$emit('update', this.publication?.id, newPublication)
            }
        },
        watch: {
            active(newValue){
                if (newValue && this.option==1){
                    this.title=this.publication?.title,
                    this.description=this.publication?.description
                }else{
                    this.title=""
                    this.description=""
                }
            }
        },
        emits: [
            'close',
            'new',
            'update'
        ]
    }
</script>

<style scoped>
    .background {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.7);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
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

    .controls {
        display: flex;
        justify-content: center;
        align-items: center;
        flex-wrap: wrap;
        gap: 5px;
    }

    button {
        color: white;
        padding: 10px;
        border-radius: 5px;
        border: none;
        font-weight: bold;
        flex: 1;
    }

</style>