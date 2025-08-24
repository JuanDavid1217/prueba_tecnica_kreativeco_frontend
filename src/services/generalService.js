import axios from 'axios';
import {ref} from 'vue'

export const currentPage = ref(0)

export const url = 'http://localhost:8080';

export const handleError = (error) => {
  if (error && error.error instanceof ErrorEvent) {
    window.alert(error.error.message);
  } else {
    if (error.code=='ERR_NETWORK'){
      window.alert('No se ha establecido conexión con el servidor.')
    }else{
      window.alert(error?.response?.data?.detail)
    }
  }
};

export const navigationError = (error, router) => {
  switch(error?.status){
    case 401:
      localStorage.clear()
      router.push('/login')
      break
  }
}

const roles = {
  'BASICO': 1,
  'MEDIO': 2,
  'MEDIO ALTO': 3,
  'ALTO MEDIO': 4,
  'ALTO': 5
}

export const getRoles = () => {
  return Object.keys(roles)
}

export const isAuth = (role, requiredLevel) => {
  role = role.toUpperCase()
  const level = roles[role]??0
  return level >= requiredLevel
} 

export const getAuthHeader = (token) => {
  if (token!=null) {
    return {
      headers:{
        Authorization: `Bearer ${token}`
      }
    }
  }
  return {}
}

export const get = async (endpoint, token=null) => {
  try{
      const response = await axios.get(`${url}${endpoint}`, getAuthHeader(token));
      return response
  }catch(error){
      handleError(error)
      return error
  }
}

export const post = async (endpoint, body, token=null) => {
  try{
      const response = await axios.post(`${url}${endpoint}`, body, getAuthHeader(token));
      return response
  }catch(error){
      handleError(error)
      return error
  }
}

export const put = async (endpoint, body, token=null) => {
  try{
      const response = await axios.put(`${url}${endpoint}`, body, getAuthHeader(token));
      return response
  }catch(error){
      handleError(error)
      return error
  }
}

export const deleteRecord = async (endpoint, token=null) =>{
  try{
      const response = await axios.delete(`${url}${endpoint}`, getAuthHeader(token));
      return response
  }catch(error){
      handleError(error)
      return error
  }
}
