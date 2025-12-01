import api from '../axios.js';

export const deleteCurtida = async ( videoId, usuarioId) => {
  try
  {
     await api.delete(`/Curtidas/${videoId}/${usuarioId}`);
  }
  catch(error)
  {
    console.error(`Erro ao deletar Curtida`,error)
    throw error;
  }
}