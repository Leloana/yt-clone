import api from '../axios.js';

export const getUsuarios = async () => {
  const response = await api.get('/Usuarios')
  return response.data;
}

export const getUsuarioById = async (id) => {
  const response = await api.get(`/Usuarios/${id}`)
  return response.data
}

export const getVideosByUserId = async (id) => {
  const response = await api.get(`/Usuarios/${id}/Videos`)
  return response.data;
}

export const getSeguidoresByUserId = async (id) => {
  const response = await api.get(`/Usuarios/${id}/Seguidores`)
  return response.data;
}

export const getSeguindoByUserId = async (id) => {
  const response = await api.get(`/Usuarios/${id}/Seguindo`)
  return response.data;
}


export const getVideosCurtidosByUserId = async (id) => {
  const response = await api.get(`/Usuarios/${id}/Curtidas`)
  return response.data;
}