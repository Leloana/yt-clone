// src/api/segues/get.ts
import api from '../axios';

// No seu arquivo de API de segues (ex: api/segues.js)

export const getCheckSegues = async (usuarioSegueId, usuarioSeguidoId) => {
  const { data } = await api.get(`/Segues/check`, { // O segundo argumento é um objeto de configuração
    params: {
      seguidorId: usuarioSegueId,
      seguidoId: usuarioSeguidoId
    }
  });
  return data;
};