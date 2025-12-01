import React, { useEffect, useState } from 'react';
import { usuarioApi} from '../../api/usuarios';
import { seguesApi} from '../../api/segues';

import { Usuario } from '../types';

interface UserSelectorProps {
  currentUserId: number;
}

const UserSelector: React.FC<UserSelectorProps> = ({ currentUserId }) => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        const allUsuarios = await usuarioApi.getUsuarios();
        // Filtra o usuário logado da lista
        setUsuarios(allUsuarios.filter(u => u.id !== currentUserId));
      } catch (error) {
        console.error("Erro ao buscar usuários:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsuarios();
  }, [currentUserId]);

  const handleFollow = async (usuarioSeguidoId: number) => {
    try {
      await seguesApi.seguirUsuario(currentUserId, usuarioSeguidoId);
      alert('Usuário seguido com sucesso!');
    } catch (error) {
      console.error("Erro ao seguir usuário:", error);
      alert('Erro ao seguir usuário.');
    }
  };

  if (loading) {
    return <div>Carregando usuários...</div>;
  }

  return (
    <div style={{ margin: '16px' }}>
      <h3>Seguir Outros Usuários</h3>
      <select onChange={(e) => handleFollow(Number(e.target.value))}>
        <option value="">Selecione um usuário para seguir</option>
        {usuarios.map(u => (
          <option key={u.id} value={u.id}>
            {u.nome}
          </option>
        ))}
      </select>
    </div>
  );
};

export default UserSelector;