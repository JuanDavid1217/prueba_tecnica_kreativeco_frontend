<template>
    <table v-if="data.length>0">
        <thead>
            <tr>
                <th v-for="columnName in columnNames" :key="columnName">{{columnName}}</th>
                <th v-if="isAuth(role, 4)">Opciones</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="(item, indexRow) in data" :key="indexRow">
                <td v-for="(value, indexColumn) in Object.values(item)" :key="indexColumn">
                    {{value}}
                </td>
                <td v-if="isAuth(role, 4)" class="options">
                    <button v-if="isAuth(role, 4)" class="button-update">Actualizar</button>
                    <button v-if="isAuth(role, 5)" @click="$emit('remove', item.id)" class="button-delete">Eliminar</button>
                </td>
            </tr>
        </tbody>
    </table>
    <div v-if="data.length<=0">Sin registros</div>
</template>

<script>
    import {isAuth} from '@/services/generalService'
    
    export default {
        name: 'TableComponent',
        props:{
            columnNames:{
                type:Array,
                required:true
            },
            data:{
                type:Array,
                required:true
            },
            role: {
                type: String,
                required:true
            }
        },
        methods: {
            isAuth
        },
        emits: [
            'remove'
        ]
    }
</script>

<style scoped>
    table {
        border-collapse: collapse;
        width: 100%;
    }

    td, th {
        border: 1px solid #ddd;
        padding: 8px;
    }

    tr:nth-child(even){background-color: #f2f2f2;}

    th {
        padding-top: 12px;
        padding-bottom: 12px;
        text-align: left;
        background-color: #2099d8;
        color: white;
    }

    .options {
        display:flex;
        flex-wrap:wrap;
        gap: 5px;
    }

    .options button {
        flex: 1;
        padding: 5px 2px;
        font-weight: bold;
        border:none;
        border-radius: 5px;
        color: white;
    }

    .button-update {
        background-color: #c403ff;
    }

    .button-update:hover{
        background-color: #b002e6;
    }

    .button-delete {
        background-color: #fc0808;
    }

    .button-delete:hover {
        background-color: #f00202;    
    }

</style>