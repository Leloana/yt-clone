import React, { useState } from 'react';
import { authApi } from '../../api/auth';
import { Usuario } from '../types';

interface LoginPageProps {
  onLogin: (user: Usuario) => void;
  onGoToRegister: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onGoToRegister }) => {
  const [formState, setFormState] = useState({ nome: '', senhaHash: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormState(prevState => ({
      ...prevState,
      [id]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const user = await authApi.login(formState.nome, formState.senhaHash);
      onLogin(user);
    } catch (err) {
      console.error('Erro ao fazer login:', err);
      setError('Credenciais inválidas. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-form-card">
      <h1 className="auth-title">Login</h1>
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label htmlFor="nome" className="form-label">Nome de Usuário</label>
          <input type="text" id="nome" className="form-input" value={formState.nome} onChange={handleInputChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="senhaHash" className="form-label">Senha</label>
          <input type="password" id="senhaHash" className="form-input" value={formState.senhaHash} onChange={handleInputChange} required />
        </div>
        {error && <p className="error-message">{error}</p>}
        <button type="submit" className="submit-button" disabled={loading}>{loading ? 'Entrando...' : 'Entrar'}</button>
        <button type="button" onClick={onGoToRegister} className="secondary-button">
          Não tem uma conta? Cadastre-se.
        </button>
      </form>
    </div>
  );
};

export default LoginPage;