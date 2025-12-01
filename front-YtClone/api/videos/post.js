import api from '../axios';

export const createVideo = async (videoData) => {
  const response = await api.post('/Videos', videoData);
  return response.data;
};

// Em videoApi.ts ou onde newCreateVideo está definido
export const newCreateVideo = async (videoData, config = {}) => {
  // Mude a URL temporariamente para o endpoint de teste
  const response = await api.post('/Videos/upload', videoData, config); 
  return response.data;
};
