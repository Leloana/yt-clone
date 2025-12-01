import api from '../axios';

export const getCurtidas = async () => {
  const data = await api.get('/Curtidas');
  return data;
}

export const getCurtidaById = async (id) => {
  const data = await api.get(`/Curtidas/${id}`);
  return data;
}

export const getInteracaoPorUsuario = async (videoId, usuarioId) => {
    const data = await api.get(`/Curtidas/video/${videoId}/usuario/${usuarioId}`);
    return data;
}