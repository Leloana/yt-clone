import api from '../axios';

export const deleteVideo = async (id) => {
  try 
  {
    await api.delete(`/Videos/${id}`);
    console.log(`Vídeo com ID ${id} deletado com sucesso.`);
  } 
  catch (error) 
  {
    console.error(`Erro ao deletar o vídeo com ID ${id}:`, error);
    throw error;
  }
};