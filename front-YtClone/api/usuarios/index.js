import { getUsuarios, getUsuarioById, getVideosByUserId,getVideosCurtidosByUserId,getSeguidoresByUserId,getSeguindoByUserId } from './get';
import { createUsuario } from './post';
import { updateUsuario } from './put';
import { deleteUsuario } from './delete';


export const usuarioApi = {
  getUsuarios,
  getUsuarioById,
  createUsuario,
  updateUsuario,
  deleteUsuario,
  getVideosByUserId,
  getVideosCurtidosByUserId,
  getSeguidoresByUserId,
  getSeguindoByUserId,
};