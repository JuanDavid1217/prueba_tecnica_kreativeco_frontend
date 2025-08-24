<template>
    <div v-if="active" class='background' @click.self="$emit('close')">
        <form @submit.prevent="handleSubmit">
            <h1>{{option==0 ? 'Nuevo' : 'Actualizar'}} usuario.</h1>
            <input v-model.trim="name" placeholder='Nombre' required/>
            <input v-model.trim="last_name" placeholder='Apellido' required/>
            <input type="email" v-model="email" v-if="option==0" placeholder='Email' required/>
            <input v-model="password" minlength="8" maxlength="16" v-if="option==0" placeholder='Contraseña' required/>
            <select v-model.trim="role" required>
                <option disabled value="">Selecciona un rol</option>
                <option v-for="value in roles" :key="value">{{value}}</option>
            </select>
            <div class="controls">
                <button class="create-button" value="create" v-if="option==0">Crear</button>
                <button class="update-button" value="update" v-else>Actualizar</button>
                <button class="cancel-button" type='button' @click="$emit('close')">Cancelar</button>
            </div>
        </form>
    </div>
</template>

<script>
    import {getRoles} from '@/services/generalService'
    export default {
        name: 'UserFormComponent',
        props: {
            active: {
                type: Boolean,
                required: true
            },
            option: {
                type: Number,
                required: true
            },
            user: {
                type: Object
            }
        },
        data() {
            return {
                name: "",
                last_name: "",
                email: "",
                password: "",
                role: "",
                roles: []
            }
        },
        methods: {
            handleSubmit(event){
                const submittedButton = event.submitter
                const action = submittedButton.value
                if (action === 'create') {
                    this.createItem()
                } else if (action === 'update') {
                    this.updateItem()
                }
            },
            createItem(){
                const newUser = {
                    name: this.name,
                    last_name: this.last_name,
                    email: this.email,
                    password: this.password,
                    role: this.role
                }
                this.$emit('new', newUser)
            },
            updateItem(){
                const newUser = {
                    name: this.name,
                    last_name: this.last_name,
                    role: this.role
                }
                this.$emit('update', this.user?.id, newUser)
            }
        },
        mounted() {
            this.roles = getRoles()
        },
        watch: {
            active(newValue){
                if (newValue && this.option==1) {
                    this.name = this.user?.name
                    this.last_name = this.user?.last_name
                    this.role = this.user?.role
                }else{
                    this.name = ""
                    this.last_name = ""
                    this.email = ""
                    this.password = ""
                    this.role = ""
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

    select, input {
        padding: 5px;
        border-radius: 5px;
        border: none;
    }

    select:focus, input:focus {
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