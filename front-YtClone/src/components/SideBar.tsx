import React from 'react';
import { Link } from 'react-router-dom';
import { Usuario } from '../types';

interface SidebarProps {
  onLogout: () => void;
  currentUserId: number;
  currentUserName: string;
  usuariosSeguindo: Usuario[];
}

const Sidebar: React.FC<SidebarProps> = ({ onLogout, currentUserId, currentUserName, usuariosSeguindo }) => {
  return (
    <div className="sidebar">
      <div className="sidebar-section">
        {/* Nome do usuário em destaque */}
        <h1 className="user-name">{currentUserName}</h1>
        
        {/* Botões de navegação */}
        <Link to={`/perfil/${currentUserId}`} className="sidebar-link">
          <button className="sidebar-button">Meu Perfil</button>
        </Link>
        <Link to="/" className="sidebar-link">
          <button className="sidebar-button">Home</button>
        </Link>
        <Link to="/canais" className="sidebar-link">
          <button className="sidebar-button">Canais</button>
        </Link>

        {/* Botão de Logout com o novo estilo vermelho */}
        <button onClick={onLogout} className="logout-button">
          Logout
        </button>
      </div>

      <div className="sidebar-section">
        <h2 className="sidebar-title">Seguindo</h2>
        <ul className="sidebar-list">
          {usuariosSeguindo.length > 0 ? (
            usuariosSeguindo.map((usuario) => (
              <li key={usuario.id} className="sidebar-list-item">
                <Link to={`/perfil/${usuario.id}`} className="channel-link">
                  {usuario.nome}
                </Link>
              </li>
            ))
          ) : (
            <li className="sidebar-list-item-empty">Você não está seguindo ninguém.</li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;