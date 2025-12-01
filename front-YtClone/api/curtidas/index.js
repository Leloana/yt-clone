import { getCurtidas, getCurtidaById,getInteracaoPorUsuario } from './get';
import { GosteiDoVideo,NaoGosteiDoVideo } from './post';
import { updateCurtida } from './put';
import { deleteCurtida } from './delete';

export const curtidaApi = {
  getInteracaoPorUsuario,
  getCurtidas,
  getCurtidaById,
  GosteiDoVideo,
  NaoGosteiDoVideo,
  updateCurtida,
  deleteCurtida,
};