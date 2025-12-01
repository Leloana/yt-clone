import api from '../axios.js';

export const updateComentario = async (curtidaData) => {
  try 
  {
     const response = await api.put(`/Comentarios/${id}`, curtidaData);
     return response.data;
  }
  catch (error)
  {
    console.error(`Erro ao Atualizar Comentario ${id}`, error);
    throw error;
  }
}