import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';

import HomePage from './pages/HomePage';
import Perfil from './pages/Perfil';
import VideoDetailsPage from './pages/VideoDetailsPage';
import VideoCreatePage from './pages/VideoCreatePage';
// import UserManagementPage from './pages/UserManagementPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Sidebar from './components/SideBar';

import { usuarioApi } from '../api/usuarios';
import api from '../api/axios.js'; // <- seu axios base
import { Usuario } from './types';
import Canais from './pages/Canais';

import './styles.css';

const App: React.FC = () => {
  const [usuarioAtual, setUsuarioAtual] = useState<Usuario | null>(null);
  const [usuariosSeguindo, setUsuariosSeguindo] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isRegistering, setIsRegistering] = useState<boolean>(false);
  const navigate = useNavigate();

  // Reidrata login do localStorage ao iniciar
  useEffect(() => {
    const raw = localStorage.getItem('auth');
    if (raw) {
      try {
        const { user, token } = JSON.parse(raw);
        if (user?.id) {
          setUsuarioAtual(user as Usuario);
          if (token) {
            api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          }
        }
      } catch (e) {
        console.warn('auth inválido no storage, limpando…');
        localStorage.removeItem('auth');
      }
    }
    setLoading(false);
  }, []);

  // Busca “seguindo” quando trocar o usuário logado
  useEffect(() => {
    const fetchSeguindo = async () => {
      if (!usuarioAtual) return;
      try {
        const usuarios = await usuarioApi.getSeguindoByUserId(usuarioAtual.id);
        setUsuariosSeguindo(usuarios);
      } catch (error) {
        console.error('Erro ao buscar quem o usuário está seguindo:', error);
      }
    };
    fetchSeguindo();
  }, [usuarioAtual]);

  const handleAuthSuccess = (user: Usuario) => {
    // authApi.login já deve ter salvo no localStorage e setado o header.
    // ainda assim, garantimos aqui:
    try {
      const raw = localStorage.getItem('auth');
      if (raw) {
        const { token } = JSON.parse(raw);
        if (token) {
          api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }
      }
    } catch {}
    setUsuarioAtual(user);
    navigate('/');
  };

  const handleLogout = () => {
    setUsuarioAtual(null);
    localStorage.removeItem('auth');
    delete api.defaults.headers.common['Authorization'];
    navigate('/');
  };

  if (loading) {
    return <div className="loading-message">Carregando…</div>;
  }

  if (!usuarioAtual) {
    return (
      <div className="auth-page-container">
        {isRegistering ? (
          <RegisterPage
            onRegister={handleAuthSuccess}
            onGoToLogin={() => setIsRegistering(false)}
          />
        ) : (
          <LoginPage
            onLogin={handleAuthSuccess}
            onGoToRegister={() => setIsRegistering(true)}
          />
        )}
      </div>
    );
  }

  // Ramo autenticado
  return (
    <div className="app-container">
      <Sidebar
        onLogout={handleLogout}
        currentUserId={usuarioAtual.id}            // <- sem optional chaining
        currentUserName={usuarioAtual.nome}
        usuariosSeguindo={usuariosSeguindo}
      />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/perfil/:usuarioId"
            element={<Perfil currentUserId={usuarioAtual.id} onFollowUpdate={async () => {
              try {
                const usuarios = await usuarioApi.getSeguindoByUserId(usuarioAtual.id);
                setUsuariosSeguindo(usuarios);
              } catch (e) {
                console.error(e);
              }
            }} />}
          />
          <Route
            path="/video/:videoId"
            element={<VideoDetailsPage currentUserId={usuarioAtual.id} onFollowUpdate={async () => {
              try {
                const usuarios = await usuarioApi.getSeguindoByUserId(usuarioAtual.id);
                setUsuariosSeguindo(usuarios);
              } catch (e) {
                console.error(e);
              }
            }}/>}
          />
          <Route
            path="/video-create"
            element={<VideoCreatePage currentUserId={usuarioAtual.id} />}
          />
          <Route path="/canais" element={<Canais />} />
          {/* <Route path="/manage-users" element={<UserManagementPage onUserSelect={handleAuthSuccess} />} /> */}
        </Routes>
      </div>
    </div>
  );
};

export default App;
