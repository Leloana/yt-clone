import { getVideos, getVideoById, getCurtidasPorVideo, getComentariosPorVideo } from './get';
import { createVideo,newCreateVideo } from './post';
import { updateVideo } from './put';
import { deleteVideo } from './delete';

export const videoApi = {
  getVideos,
  getVideoById,
  createVideo,
  updateVideo,
  deleteVideo,
  getComentariosPorVideo,
  getCurtidasPorVideo,
  newCreateVideo
};