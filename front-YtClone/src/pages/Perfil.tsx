import React, { useState, useEffect, useCallback } from 'react';
import { usuarioApi } from '../../api/usuarios';
import { seguesApi } from '../../api/segues';
import { Usuario, Video } from '../types';
import { Link, useParams } from 'react-router-dom';
import VideoGrid from '../components/VideoGrid';

interface PerfilProps {
  currentUserId: number;
  onFollowUpdate: () => void;
}

const Perfil: React.FC<PerfilProps> = ({ currentUserId, onFollowUpdate }) => {
  const { usuarioId } = useParams<{ usuarioId?: string }>(); // <- pode vir undefined
  const [isFollowing, setIsFollowing] = useState<boolean>(false);
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [seguindo, setSeguindo] = useState<Usuario[]>([]);
  const [seguidores, setSeguidores] = useState<Usuario[]>([]);
  const [videosCurtidos, setCurtidos] = useState<Video[]>([]);
  const [videosDoUsuario, setVideosDoUsuario] = useState<Video[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Converte o param para número com segurança
  const getPerfilIdNumber = useCallback(() => {
    if (!usuarioId) return NaN;
    const n = Number(usuarioId);
    return Number.isFinite(n) ? n : NaN;
  }, [usuarioId]);

  const fetchFollows = async () => {
    try{
      setLoading(true);
      const [
        seguindinho,
        seguidorezinhos,
      ] = await Promise.all([
        usuarioApi.getSeguindoByUserId(perfilIdNumber),
        usuarioApi.getSeguidoresByUserId(perfilIdNumber),
      ]);
      setSeguindo(seguindinho);
      setSeguidores(seguidorezinhos);
      const segue = await seguesApi.getCheckSegues(currentUserId,perfilIdNumber);
      setIsFollowing(segue.isFollowing);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  }

  const fetchData = useCallback(async () => {
    const perfilIdNumber = getPerfilIdNumber();
    if (!Number.isFinite(perfilIdNumber)) {
      // Param inválido: evita chamadas à API tipo /Usuarios/NaN
      setUsuario(null);
      setSeguindo([]);
      setSeguidores([]);
      setCurtidos([]);
      setVideosDoUsuario([]);
      setIsFollowing(false);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const [
        usuarioData,
        seguindinho,
        seguidorezinhos,
        videosCurtidosData,
        videoData
      ] = await Promise.all([
        usuarioApi.getUsuarioById(perfilIdNumber),
        usuarioApi.getSeguindoByUserId(perfilIdNumber),
        usuarioApi.getSeguidoresByUserId(perfilIdNumber),
        usuarioApi.getVideosCurtidosByUserId(perfilIdNumber),
        usuarioApi.getVideosByUserId(perfilIdNumber),
      ]);
      setUsuario(usuarioData);
      setSeguindo(seguindinho);
      setSeguidores(seguidorezinhos);
      setCurtidos(videosCurtidosData);
      setVideosDoUsuario(videoData);

      // Seguindo = o usuário logado (currentUserId) aparece na lista de seguidores do perfil visitado
      const segue = await seguesApi.getCheckSegues(currentUserId,perfilIdNumber);
      setIsFollowing(segue.isFollowing);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  }, [getPerfilIdNumber, currentUserId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleToggleFollow = async () => {
    const perfilIdNumber = getPerfilIdNumber();
    if (!Number.isFinite(perfilIdNumber)) return;

    if (perfilIdNumber === currentUserId) {
      return;
    }

    try {
      if (isFollowing) {
        await seguesApi.deixarDeSeguirUsuario(currentUserId, perfilIdNumber);
        fetchFollows();
      } else {
        await seguesApi.seguirUsuario(currentUserId, perfilIdNumber);
        fetchFollows();
      }
      onFollowUpdate();
    } catch (err) {
      console.error('Erro ao seguir/deixar de seguir:', err);
      alert('Ocorreu um erro. Tente novamente.');
    }
  };

  // Estados de carregamento / inválido
  const perfilIdNumber = getPerfilIdNumber();
  if (!Number.isFinite(perfilIdNumber)) {
    return <div className="not-found-message">Perfil inválido.</div>;
  }

  if (loading) {
    return <div className="loading-message">Carregando perfil...</div>;
  }

  if (!usuario) {
    return <div className="not-found-message">Usuário não encontrado.</div>;
  }

  const isOwner = perfilIdNumber === currentUserId;

  return (
    <div className="perfil-container">
      <div className="perfil-header">
        <h1 className="perfil-title">{usuario.nome}</h1>
        <p className="perfil-info">{seguidores.length} seguidores</p>

        {!isOwner && (
          <button
            onClick={handleToggleFollow}
            className={`follow-button ${isFollowing ? 'unfollow' : ''}`}
          >
            {isFollowing ? 'Deixar de seguir' : 'Seguir'}
          </button>
        )}

        {isOwner && (
          <Link to="/video-create" className="create-video-link">
            <button className="create-video-button">Criar Vídeo</button>
          </Link>
        )}
      </div>

      <div className="perfil-sections">
        <div className="perfil-section">
          <h2 className="section-title">Vídeos do Usuário</h2>
            <VideoGrid videos={videosDoUsuario} />
        </div>

        <div className="perfil-section">
          <h2 className="section-title">Vídeos Curtidos</h2>
          <VideoGrid videos = {videosCurtidos} />
        </div>

        <div className="perfil-section">
          <h2 className="section-title">Seguidores ({seguidores.length})</h2>
          {seguidores.length > 0 ? (
            <ul className="user-list">
              {seguidores.map(s => (
                <li key={s.id} className="user-list-item">
                  <Link to={`/perfil/${s.id}`} className="user-link">
                    {s.nome}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-message">Nenhum seguidor encontrado.</p>
          )}
        </div>

        <div className="perfil-section">
          <h2 className="section-title">Seguindo ({seguindo.length})</h2>
          {seguindo.length > 0 ? (
            <ul className="user-list">
              {seguindo.map(s => (
                <li key={s.id} className="user-list-item">
                  <Link to={`/perfil/${s.id}`} className="user-link">
                    {s.nome}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-message">Você não está seguindo ninguém.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Perfil;
