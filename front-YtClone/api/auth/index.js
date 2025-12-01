import api from '../axios';

// Normaliza possíveis chaves PascalCase vindas do .NET
const normalizeUser = (user = {}) => ({
  id: user.id ?? user.Id,
  nome: user.nome ?? user.Nome,
  // adicione aqui outros campos que você usa no front
});

export const login = async (nome, senhaHash) => {
  const { data } = await api.post('/Auth/login', { nome, senhaHash });

  // Suporta respostas { user, token } ou apenas { ...user }
  const rawUser = data.user ?? data;
  const user = normalizeUser(rawUser);
  const token = data.token ?? null;

  // Persiste no localStorage
  localStorage.setItem('auth', JSON.stringify({ user, token }));

  // Configura header Authorization para próximas requisições
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }

  // Retorna o usuário normalizado para o App.tsx
  return user;
};

export const register = async (newUser) => {
  const { data } = await api.post('/Auth/register', newUser);
  return data;
};

export const authApi = {
  login,
  register,
};
