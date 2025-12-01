import { getComentarios,getComentarioById,getComentariosByVideo } from './get';
import { createComentario } from './post';
import { updateComentario } from './put';
import { deleteComentario } from './delete';

export const comentarioApi = {
  getComentarios,
  getComentarioById,
  getComentariosByVideo,
  createComentario,
  updateComentario,
  deleteComentario,
};