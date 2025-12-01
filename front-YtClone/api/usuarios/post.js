import api from '../axios.js';

export const createUsuario = async (usuarioData) => {
  const response = await api.post('/Usuarios', usuarioData);
  return response.data;
}