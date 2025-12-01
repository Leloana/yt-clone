import React, { useState } from 'react';
import { authApi } from '../../api/auth';
import { Usuario } from '../types';

interface RegisterPageProps {
  onRegister: (user: Usuario) => void;
  onGoToLogin: () => void;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ onRegister, onGoToLogin }) => {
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
      const newUser = await authApi.register({ nome: formState.nome, senhaHash: formState.senhaHash });
      onRegister(newUser);
    } catch (err) {
      console.error('Erro ao registrar:', err);
      setError('Erro ao criar usuário. Tente outro nome.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-form-card">
      <h1 className="auth-title">Cadastre-se</h1>
      <form onSubmit={handleSubmit} className="auth-form">
        <div className="form-group">
          <label htmlFor="nome" className="form-label">Nome de Usuário</label>
          <input 
            type="text" 
            id="nome" 
            className="form-input" 
            value={formState.nome} 
            onChange={handleInputChange} 
            required 
          />
        </div>
        <div className="form-group">
          <label htmlFor="senhaHash" className="form-label">Senha</label>
          <input 
            type="password" 
            id="senhaHash" 
            className="form-input" 
            value={formState.senhaHash} 
            onChange={handleInputChange} 
            required 
          />
        </div>
        {error && <p className="error-message">{error}</p>}
        <button type="submit" className="submit-button" disabled={loading}>
          {loading ? 'Cadastrando...' : 'Cadastrar'}
        </button>
        <button type="button" onClick={onGoToLogin} className="secondary-button">
          Já tem uma conta? Faça login.
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;