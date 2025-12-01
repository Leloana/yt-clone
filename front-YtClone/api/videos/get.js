import api from '../axios';

export const getVideos = async () => {
  const response = await api.get('/Videos');
  return response.data;
};

export const getVideoById = async (id) => {
  const response = await api.get(`/Videos/${id}`);
  return response.data;
};

export const getCurtidasPorVideo = async (id) => {
  const response = await api.get(`/Videos/${id}/Curtidas`);
  return response.data;
};

export const getComentariosPorVideo = async (id) => {
  const response = await api.get(`/Videos/${id}/Comentarios`);
  return response.data;
};