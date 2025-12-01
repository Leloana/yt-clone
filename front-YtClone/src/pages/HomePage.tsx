import React, { useEffect, useState } from 'react';
import VideoGrid from '../components/VideoGrid';
import { videoApi } from '../../api/videos';
import { Video } from '../types';

const HomePage: React.FC = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const videoData = await videoApi.getVideos();
        setVideos(videoData);
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="loading-message">Carregando vídeos...</div>;
  }

  return (
    <div className="home-page-container">
      <h1 className="page-title">Todos os Vídeos</h1>
      <VideoGrid videos={videos} />
    </div>
  );
};

export default HomePage;