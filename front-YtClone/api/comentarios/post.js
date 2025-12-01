// src/api/comentarios/post.ts
import api from '../axios';

export const createComentario = async ({ videoId, usuarioId, texto }) => {
  const { data } = await api.post('/Comentarios', {
    videoId,
    usuarioId,
    texto
  });
  return data;
};
