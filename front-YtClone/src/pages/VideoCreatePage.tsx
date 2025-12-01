import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { videoApi } from '../../api/videos';

interface VideoCreatePageProps {
  currentUserId: number;
}

const VideoCreatePage: React.FC<VideoCreatePageProps> = ({ currentUserId }) => {
  const navigate = useNavigate();

  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFile(e.target.files?.[0] ?? null);
  };

  const onThumbnailFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setThumbnailFile(e.target.files?.[0] ?? null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // sanity checks
    if (!titulo?.trim() || !descricao?.trim()) {
      setError('Preencha título e descrição.');
      return;
    }
    if (!file) {
      setError('Selecione um arquivo de vídeo.');
      return;
    }
    if (!Number.isFinite(currentUserId)) {
      setError('Usuário inválido. Faça login novamente.');
      console.error('[Upload] currentUserId inválido:', currentUserId);
      return;
    }
    if (!thumbnailFile) {
        setError('Selecione um arquivo de thumbnail.');
        return;
    }

    try {
      setLoading(true);
      setProgress(0);

      const form = new FormData();
      // CORREÇÃO: Altere as chaves para PascalCase para corresponder ao DTO do C#
      form.append('File', file);
      form.append('ThumbnailFile', thumbnailFile);
      form.append('Titulo', titulo.trim());
      form.append('Descricao', descricao.trim());
      form.append('UsuarioId', String(currentUserId));

      console.group('[Upload] Verificando o conteúdo do FormData antes do envio');
      for (let [key, value] of form.entries()) {
        console.log(`${key}:`, value);
      }


      const data = await videoApi.newCreateVideo(form, {
        // NÃO force Content-Type; axios define o boundary do multipart
        onUploadProgress: (e: ProgressEvent) => {
          // alguns browsers não setam e.total
          const total = (e.total ?? file.size) || 1;
          const p = Math.min(100, Math.round((e.loaded / total) * 100));
          setProgress(p);
        },
      });



      navigate(`/video/${data.id}`);
    } catch (err: any) {
      console.group('[Upload] ERRO no envio');
      // axios error friendly
      const status = err?.response?.status;
      const body = err?.response?.data;
      console.error('status:', status);
      console.error('response data:', body);
      console.error('stack or message:', err?.stack || err?.message || err);
      console.groupEnd();

      // mensagem amigável
      const msg =
        body?.message ??
        (status === 400
          ? 'Requisição inválida (400). Verifique os campos.'
          : status === 413
          ? 'Arquivo muito grande (413).'
          : 'Não foi possível enviar o vídeo. Tente novamente.');
      setError(msg);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="create-video-container">
      <h1 className="page-title">Enviar Novo Vídeo</h1>

      <form className="create-video-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="titulo" className="form-label">Título</label>
          <input
            id="titulo"
            type="text"
            className="form-input"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="descricao" className="form-label">Descrição</label>
          <textarea
            id="descricao"
            className="form-textarea"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="file" className="form-label">Arquivo de Vídeo</label>
          <input
            id="file"
            type="file"
            accept="video/*"
            className="form-input"
            onChange={onFileChange}
            disabled={loading}
          />
        </div>
        <div className="form-group">
          <label htmlFor="thumbnail" className="form-label">Arquivo de Thumbnail</label>
          <input
            id="thumbnail" type="file" accept="image/*"
            className="form-input" onChange={onThumbnailFileChange}
            disabled={loading}
          />
        </div>

        {progress > 0 && (
          <div className="form-group">
            <div style={{ background: '#333', borderRadius: 8, height: 10 }}>
              <div
                style={{
                  width: `${progress}%`,
                  height: 10,
                  borderRadius: 8,
                  background: '#c00',
                  transition: 'width .2s ease',
                }}
              />
            </div>
            <p style={{ marginTop: 8, textAlign: 'right', fontSize: 14 }}>{progress}%</p>
          </div>
        )}

        {error && <p className="error-message">{error}</p>}

        <button type="submit" className="submit-button" disabled={loading || !file}>
          {loading ? 'Enviando...' : 'Enviar Vídeo'}
        </button>
      </form>
    </div>
  );
};

export default VideoCreatePage;
