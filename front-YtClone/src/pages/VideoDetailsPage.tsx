import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { videoApi } from '../../api/videos';
import { comentarioApi } from '../../api/comentarios';
import { Comentario, Video } from '../types';
import { curtidaApi } from '../../api/curtidas';
import { useNavigate } from 'react-router-dom';
import { seguesApi } from '../../api/segues';

// Defina a interface para o tipo de interação
type Interacao = 'Nenhum' | 'Gostei' | 'NaoGostei';

interface VideoDetailsPageProps {
  currentUserId: number;
  onFollowUpdate: () => void;
}

const VideoDetailsPage: React.FC<VideoDetailsPageProps> = ({ currentUserId,onFollowUpdate }) => {
  const navigate = useNavigate();

  const { videoId } = useParams<{ videoId: string }>();
  const [video, setVideo] = useState<Video | null>(null);
  const [curtidas, setCurtidas] = useState<number | null>(null);
  const [descurtidas, setDescurtidas] = useState<number | null>(null);
  const [userCurtiu, setUserCurtiu] = useState<Interacao>("Nenhum");
  const [isFollowing, setIsFollowing] = useState<boolean>(false);
  const [comentarios, setComentarios] = useState<Comentario[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [novoComentario, setNovoComentario] = useState<string>('');

  const fetchAllData = async () => {
    if (!videoId) {
      setError('ID do vídeo não fornecido.');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const videoResponse = await videoApi.getVideoById(Number(videoId));
      setVideo(videoResponse);

      const segue = await seguesApi.getCheckSegues(currentUserId,videoResponse.usuario.id);
      setIsFollowing(segue.isFollowing);

      const comentariosResponse = await videoApi.getComentariosPorVideo(Number(videoId));
      setComentarios(comentariosResponse);
    } catch (err) {
      console.error('Erro ao carregar os detalhes do vídeo:', err);
      setError('Não foi possível carregar as informações do vídeo.');
    } finally {
      setLoading(false);
    }
  };

  const fetchComentariosData = async () => {
    try{
      const comentariosResponse = await videoApi.getComentariosPorVideo(Number(videoId));
      setComentarios(comentariosResponse);
    }catch (err) {
      console.error('Erro ao carregar os detalhes do vídeo:', err);
      setError('Não foi possível carregar as informações do vídeo.');
    } finally {
      setLoading(false);
    }
  }

  const fetchCurtidasData = async () => {
    try {
      const counts = await videoApi.getCurtidasPorVideo(Number(videoId));
      setCurtidas(counts.gostei);
      setDescurtidas(counts.naoGostei);

      const userInteracao = await curtidaApi.getInteracaoPorUsuario(Number(videoId), currentUserId);
      setUserCurtiu(userInteracao.data);
    } catch (err) {
      console.error('Erro ao carregar os detalhes do vídeo:', err);
      setError('Não foi possível carregar as informações do vídeo.');
    }
  };

  useEffect(() => {
    fetchAllData();
    fetchCurtidasData();
  }, [videoId, currentUserId]);

  const handleCurtida = async () => {
    try {
      if (userCurtiu === 'Gostei') {
        await curtidaApi.deleteCurtida(Number(videoId), currentUserId);
      } else {
        await curtidaApi.GosteiDoVideo(Number(videoId), currentUserId);
      }
      await fetchCurtidasData();
    } catch (err) {
      console.error("Erro ao curtir:", err);
    }
  };

  const handleDelete = async () => {
    if (!video) return;

    // Peça confirmação para evitar exclusões acidentais
    const confirmDelete = window.confirm(
      "Tem certeza que deseja excluir este vídeo? Esta ação não pode ser desfeita."
    );

    if (confirmDelete) {
      try {
        // Chame a nova função da API que vamos criar
        await videoApi.deleteVideo(video.id);
        // Redirecione o usuário para a página inicial
        navigate('/');
      } catch (err) {
        console.error("Erro ao excluir vídeo:", err);
      }
    }
  };

  const handleDescurtida = async () => {
    try {
      if (userCurtiu === 'NaoGostei') {
        await curtidaApi.deleteCurtida(Number(videoId), currentUserId);
      } else {
        await curtidaApi.NaoGosteiDoVideo(Number(videoId), currentUserId);
      }
      await fetchCurtidasData();
    } catch (err) {
      console.error("Erro ao descurtir:", err);
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoComentario.trim()) return;

    try {
      await comentarioApi.createComentario({
        videoId: Number(videoId),
        usuarioId: currentUserId,
        texto: novoComentario,
      });
      setNovoComentario('');
      await fetchComentariosData();
    } catch (err) {
      console.error('Erro ao enviar comentário:', err);
    }
  };

  const handleDeleteComentario = async (comentarioId: number) => {
    try {
      await comentarioApi.deleteComentario(comentarioId);
      await fetchComentariosData();
      
    } catch (err) {
      console.error('Erro ao deletar comentário:', err);
    }
  };

    const handleToggleFollow = async () => {
      const perfilIdNumber = video?.usuarioId;
      if (!Number.isFinite(perfilIdNumber)) return;
  
      if (perfilIdNumber === currentUserId) {
        return;
      }
  
      try {
        if (isFollowing) {
          await seguesApi.deixarDeSeguirUsuario(currentUserId, perfilIdNumber);
          setIsFollowing(false);
        } else {
          await seguesApi.seguirUsuario(currentUserId, perfilIdNumber);
          setIsFollowing(true);
        }
        onFollowUpdate();
      } catch (err) {
        console.error('Erro ao seguir/deixar de seguir:', err);
      }
    };

  if (loading) {
    return <div className="loading-message">Carregando detalhes do vídeo...</div>;
  }

  if (error) {
    return <div className="error-message">Erro: {error}</div>;
  }

  if (!video) {
    return <div className="not-found-message">Vídeo não encontrado.</div>;
  }

  const videoSrc = `http://localhost:5166${video.url}`;
  const isOwner = currentUserId === video.usuarioId;

  return (
    <div className="video-details-container">
      <div className="video-player">
        <video
            src={videoSrc}
            controls  
            autoPlay   
            muted    
            width="100%" 
            >
          Seu navegador não suporta a tag de vídeo.
        </video>
      </div>

      <div className="video-info-section">
        <h1 className="video-details-title">{video.titulo}</h1>
        <div className="video-meta">
          <span className="video-author-name">Autor: {video.usuario?.nome || 'Desconhecido'}</span>
          <div className="video-actions">
            {!isOwner && (
                <button
                  onClick={handleToggleFollow}
                  className={`follow-button ${isFollowing ? 'unfollow' : ''}`}
                >
                  {isFollowing ? 'Deixar de seguir' : 'Seguir'}
                </button>
            )}
            
            {currentUserId == video.usuarioId && (<button
              onClick={handleDelete}
              className={`dislike-button`}
            >
              Excluir
            </button>)}
            <button
              onClick={handleCurtida}
              className={`like-button ${userCurtiu === 'Gostei' ? 'active' : ''}`}
            >
              Curtir ({curtidas !== null ? curtidas : 0})
            </button>
            <button
              onClick={handleDescurtida}
              className={`dislike-button ${userCurtiu === 'NaoGostei' ? 'active' : ''}`}
            >
              Descurtir ({descurtidas !== null ? descurtidas : 0})
            </button>
          </div>
        </div>
        <p className="video-description">{video.descricao}</p>
      </div>

      <div className="comments-section">
        <h3 className="comments-title">Comentários ({comentarios.length})</h3>

        <form onSubmit={handleCommentSubmit} className="comment-form">
          <textarea
            value={novoComentario}
            onChange={(e) => setNovoComentario(e.target.value)}
            placeholder="Adicione um comentário..."
            className="comment-textarea"
          />
          <button type="submit" className="comment-submit-button">Comentar</button>
        </form>

        <ul className="comments-list">
          {comentarios.length > 0 ? (
            comentarios.map((comentario) => (
              <li key={comentario.id} className="comment-item">
                <div className="comment-content">
                  <p className="comment-author"><strong>{comentario.usuarioNome}</strong></p>
                  <p className="comment-text">{comentario.texto}</p>
                </div>
                {comentario.usuarioId === currentUserId && (
                  <button onClick={() => handleDeleteComentario(comentario.id)} className="delete-comment-button">
                    Excluir
                  </button>
                )}
              </li>
            ))
          ) : (
            <p className="no-comments-message">Nenhum comentário encontrado.</p>
          )}
        </ul>
      </div>
    </div>
  );
};

export default VideoDetailsPage;