import React, { useState, useEffect } from 'react';
import { usuarioApi } from '../../api/usuarios';
import { Usuario } from '../types';

interface UserManagementPageProps {
  onUserSelect: (userId: number) => void;
}

const UserManagementPage: React.FC<UserManagementPageProps> = ({ onUserSelect }) => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [formState, setFormState] = useState({ nome: '', senhaHash: '' });
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const fetchUsuarios = async () => {
    setLoading(true);
    try {
      const allUsuarios = await usuarioApi.getUsuarios();
      setUsuarios(allUsuarios);
    } catch (err) {
      console.error('Erro ao carregar usuários:', err);
      setError('Não foi possível carregar a lista de usuários.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormState(prevState => ({
      ...prevState,
      [id]: value,
    }));
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setError(null);
    const { nome, senhaHash } = formState;

    if (!nome || !senhaHash) {
      setError('Por favor, preencha todos os campos.');
      setFormLoading(false);
      return;
    }

    try {
      await usuarioApi.createUsuario({ nome, senhaHash });
      alert('Usuário criado com sucesso!');
      setFormState({ nome: '', senhaHash: '' });
      await fetchUsuarios(); // Recarrega a lista
    } catch (err) {
      console.error('Erro ao criar usuário:', err);
      setError('Não foi possível criar o usuário. Tente novamente.');
    } finally {
      setFormLoading(false);
    }
  };

  if (loading) {
    return <div>Carregando gerenciamento de usuários...</div>;
  }

  return (
    <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Gerenciamento de Usuários</h1>

      {/* Formulário para criar novo usuário */}
      <div style={{ marginBottom: '40px' }}>
        <h2>Criar Novo Usuário</h2>
        <form onSubmit={handleCreateUser} style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '400px' }}>
          <div>
            <label htmlFor="nome" style={{ display: 'block', marginBottom: '8px' }}>Nome</label>
            <input
              id="nome"
              type="text"
              value={formState.nome}
              onChange={handleInputChange}
              required
              style={{ width: '100%', padding: '8px' }}
            />
          </div>
          <div>
            <label htmlFor="senhaHash" style={{ display: 'block', marginBottom: '8px' }}>Senha</label>
            <input
              id="senhaHash"
              type="password"
              value={formState.senhaHash}
              onChange={handleInputChange}
              required
              style={{ width: '100%', padding: '8px' }}
            />
          </div>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          <button type="submit" disabled={formLoading} style={{ padding: '10px' }}>
            {formLoading ? 'Criando...' : 'Criar Usuário'}
          </button>
        </form>
      </div>

      {/* Lista para escolher o usuário */}
      <div>
        <h2>Escolher Usuário Ativo</h2>
        {usuarios.length > 0 ? (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {usuarios.map(user => (
              <li key={user.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', border: '1px solid #ccc', padding: '8px', borderRadius: '4px' }}>
                <span>{user.nome}</span>
                <button onClick={() => onUserSelect(user.id)} style={{ padding: '6px 12px' }}>
                  Selecionar
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p>Nenhum usuário encontrado. Crie um acima.</p>
        )}
      </div>
    </div>
  );
};

export default UserManagementPage;