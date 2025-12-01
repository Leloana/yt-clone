export interface Usuario {
  id: number;
  nome: string;
 
}

export interface Video {
  id: number;
  titulo: string;
  descricao: string;
  url: string;
  publicadoEm: string;      // Adicionado para a data de publicação
  visualizacoes: number;    // Adicionado para a contagem de views
  usuarioId: number;
  usuario: Usuario;         // Objeto do usuário que fez o upload
  thumbnailUrl: string | null; // Adicionado para a thumbnail
 
}

export interface Segue {
  id: number;
  usuarioSegueId: number;
  usuarioSeguidoId: number;
  usuarioSeguido: Usuario; 
}

export interface Comentario {
  id: number;
  texto: string;
  usuarioId: number;
  usuario: Usuario;
  videoId: number;
  video: Video;
  usuarioNome: string; // Apenas para frontend
}
