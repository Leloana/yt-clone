import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5166/api/',
});

// Interceptor de Requisição
api.interceptors.request.use(
  (config) => {
    // --- LÓGICA DE AUTENTICAÇÃO ---
    // 1. Tenta pegar o token do localStorage.
    // ATENÇÃO: Substitua 'seu_token_jwt' pela chave REAL que você usa para salvar o token!
    const token = localStorage.getItem('seu_token_jwt');

    // 2. Se o token existir, anexa ele no cabeçalho Authorization.
    if (token) {
      // O formato é "Bearer " seguido pelo token.
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    // --- FIM DA LÓGICA DE AUTENTICAÇÃO ---


    // --- LÓGICA DO CONTENT-TYPE (que já tínhamos) ---
    if (!(config.data instanceof FormData)) {
      config.headers['Content-Type'] = 'application/json';
    }
    // --- FIM DA LÓGICA DO CONTENT-TYPE ---

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;