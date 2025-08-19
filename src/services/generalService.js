import axios from 'axios';

export const url = 'http://localhost:8080';

export const handleError = (error) => {
  let errorMessage = '';
  if (error && error.error instanceof ErrorEvent) {
    errorMessage = error.error.message;
  } else {
    errorMessage = 'No se ha establecido conexión con el servidor.'
    if (error.code!='ERR_NETWORK'){
      errorMessage = error?.response?.data?.detail
    }
  }
  window.alert(errorMessage);
};

export const isAuth = (role, requiredLevel) => {
  const roles = {
    'BASICO': 1,
    'MEDIO': 2,
    'MEDIO ALTO': 3,
    'ALTO MEDIO': 4,
    'ALTO': 5
  }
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
