import api from '../axios';

export const updateVideo = async (id, videoData) => {
  try {
    const response = await api.put(`/Videos/${id}`, videoData);
    return response.data;
  } catch (error) {
    console.error(`Erro ao atualizar o vídeo com ID ${id}:`, error);
    throw error;
  }
};