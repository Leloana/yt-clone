using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace YtClone.Models
{
    public class Comentario
    {
        public int Id { get; set; }
        public DateTime CriadoEm { get; set; } = DateTime.UtcNow;
        [Required]
        public string Texto { get; set; } = string.Empty;
        [ForeignKey("Usuario")]
        public int UsuarioId { get; set; }
        [JsonIgnore]

        public Usuario Usuario { get; set; } = null!;
        [ForeignKey("Video")]
        public int VideoId { get; set; }
        [JsonIgnore]

        public Video Video { get; set; } = null!;
    }
}