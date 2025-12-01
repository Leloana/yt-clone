import api from '../axios.js';

export const updateUsuario = async (usuarioData) => {
  try 
  {
     const response = await api.put(`/Usuarios/${id}`, usuarioData);
     return response.data;
  }
  catch (error)
  {
    console.error(`Erro ao Atualizar Usuario ${id}`, error);
    throw error;
  }
}