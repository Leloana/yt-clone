import api from '../axios';

export const seguirUsuario = async (usuarioSegueId, usuarioSeguidoId) => {
  const response = await api.post('/Segues', { usuarioSegueId, usuarioSeguidoId });
  return response.data;
};

export const deixarDeSeguirUsuario = async (usuarioSegueId, usuarioSeguidoId) => {
  const response = await api.delete(`/Segues/${usuarioSegueId}/${usuarioSeguidoId}`);
  return response.data;
};