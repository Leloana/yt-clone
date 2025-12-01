import api from '../axios.js';

export const updateCurtida = async (curtidaData) => {
  try 
  {
     const response = await api.put(`/Curtidas/${id}`, curtidaData);
     return response.data;
  }
  catch (error)
  {
    console.error(`Erro ao Atualizar Curtida ${id}`, error);
    throw error;
  }
}