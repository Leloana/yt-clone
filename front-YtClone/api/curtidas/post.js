// src/api/curtidas/post.ts
import api from '../axios';

// interacao: 1=Gostei, 2=NaoGostei (conforme enum)
export const GosteiDoVideo = async ( videoId, usuarioId ) => {
  const { data } = await api.post(`/Curtidas/Gostei/${videoId}/${usuarioId}`);
  return data; // curtida atualizada ou null se desfez
};

export const NaoGosteiDoVideo = async ( videoId, usuarioId ) => {
  const { data } = await api.post(`/Curtidas/NaoGostei/${videoId}/${usuarioId}`);
  return data; // curtida atualizada ou null se desfez
};