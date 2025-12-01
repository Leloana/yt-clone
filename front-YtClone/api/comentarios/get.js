// src/api/comentarios/get.ts
import api from '../axios';

export const getComentarios = async () => {
  const data = await api.get('/Comentarios');
  return data;
}

export const getComentarioById = async (id) => {
  const data = await api.get(`/Comentarios/${id}`);
  return data;
}

export const getComentariosByVideo = async (videoId) => {
  const { data } = await api.get(`/Comentarios/video/${videoId}`);
  return data;
};
