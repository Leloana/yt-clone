import React from 'react';
import { Video } from '../types';
import { Link } from 'react-router-dom';

interface VideoGridProps {
  videos: Video[];
}

const VideoGrid: React.FC<VideoGridProps> = ({ videos }) => {
  if (!videos || videos.length === 0) {
    return <div className="video-grid-empty">Nada por aqui</div>;
  }

  return (
    <div className="video-grid">
      {videos.map(video => {
        // MUDANÇA 1: Construir a URL completa da thumbnail, se ela existir.
        // Isso é necessário porque seu frontend e backend rodam em portas diferentes.
        const thumbnailSrc = video.thumbnailUrl
          ? `http://localhost:5166${video.thumbnailUrl}`
          : null;

        return (
          <Link key={video.id} to={`/video/${video.id}`} className="video-card">
            <div className="video-thumbnail">
              {thumbnailSrc ? (
                <img 
                  src={thumbnailSrc} 
                  alt={`Thumbnail do vídeo ${video.titulo}`} 
                  className="thumbnail-image" 
                />
              ) : (
                <div className="thumbnail-placeholder">
                  🎬
                </div>
              )}
            </div>
            <div className="video-info">
              <h3 className="video-title">{video.titulo}</h3>
              <p className="video-author">Autor: {video.usuario?.nome || 'Desconhecido'}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default VideoGrid;