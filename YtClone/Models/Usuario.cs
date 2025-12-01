using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace YtClone.Models
{
    public class Usuario
    {
        public int Id { get; set; }
        [Required]
        public string Nome { get; set; } = string.Empty;
        [Required]
        public string SenhaHash { get; set; } = string.Empty;
        [JsonIgnore]
        public ICollection<Segue> Seguindo { get; set; } = new List<Segue>();
        [JsonIgnore]
        public ICollection<Segue> Seguidores { get; set; } = new List<Segue>();
        [JsonIgnore]
        public ICollection<Video> Videos { get; set; } = new List<Video>();
        [JsonIgnore]
        public ICollection<Comentario> Comentarios { get; set; } = new List<Comentario>();
        [JsonIgnore]
        public ICollection<Curtida> Curtidas { get; set; } = new List<Curtida>();
    }
}
