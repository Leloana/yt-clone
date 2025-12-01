using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace YtClone.Models
{
    public enum VideoStorageProvider { Local = 0, S3 = 1, MinIO = 2 }
    public enum VideoStatus { Uploading = 0, Processing = 1, Ready = 2, Failed = 3 }

    public class Video
    {
        public int Id { get; set; }
        [Required] public string Titulo { get; set; } = string.Empty;
        [Required] public string Descricao { get; set; } = string.Empty;

        // URL de playback (local: http://localhost:5166/uploads/xxx.mp4 | prod: https://cdn/.../xxx.m3u8)
        [Required] public string Url { get; set; } = string.Empty;

        public DateTime PublicadoEm { get; set; } = DateTime.UtcNow;
        public int Visualizacoes { get; set; } = 0;

        [ForeignKey("Usuario")] public int UsuarioId { get; set; }
        public Usuario Usuario { get; set; } = null!;

        public VideoStorageProvider Storage { get; set; } = VideoStorageProvider.Local;
        public string? ObjectKey { get; set; }      // ex.: "uploads/uuid.mp4" (Local) ou "raw/uuid.mp4" (S3)
        public string? Bucket { get; set; }         // S3/MinIO
        public string? LocalPath { get; set; }      // caminho físico quando Local
        public string? ContentType { get; set; }
        public long? SizeBytes { get; set; }
        public int? DurationSeconds { get; set; }
        public int? Width { get; set; }
        public int? Height { get; set; }
        public VideoStatus Status { get; set; } = VideoStatus.Uploading;
        public string? ErrorMessage { get; set; }
        public string? HlsManifestKey { get; set; }
        public string? ThumbnailUrl { get; set; }

        public ICollection<Curtida> Curtidas { get; set; } = new List<Curtida>();
        public ICollection<Comentario> Comentarios { get; set; } = new List<Comentario>();
    }

}
