using System.ComponentModel.DataAnnotations;

namespace YtClone.DTOs
{
    public class CreateComentarioDto
    {
        [Required]
        public int VideoId { get; set; }
        [Required]
        public int UsuarioId { get; set; }
        [Required]
        public string Texto { get; set; } = string.Empty;
    }
}