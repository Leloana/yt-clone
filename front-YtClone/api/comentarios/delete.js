import api from '../axios.js';

export const deleteComentario = async (id) => {
  try
  {
     await api.delete(`/Comentarios/${id}`);
  }
  catch(error)
  {
    console.error(`Erro ao deletar Comentario ${id}`,error)
    throw error;
  }
}