import api from '../axios.js';

export const deleteUsuario = async (id) => {
  try
  {
     await api.delete(`/Usuarios/${id}`);
     console.log(`Usuario ${id} deletado com sucesso`);
  }
  catch(error)
  {
    console.error(`Erro ao deletar Usuario ${id}`,error)
    throw error;
  }
}