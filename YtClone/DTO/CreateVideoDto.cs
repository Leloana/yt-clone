using System.ComponentModel.DataAnnotations;

namespace YtClone.DTOs
{
    public class CreateVideoDto
    {
        [Required]
        public string Titulo { get; set; } = string.Empty; // Adicione isso
        [Required]
        public string Descricao { get; set; } = string.Empty; // Adicione isso
        [Required]
        public string Url { get; set; } = string.Empty; // Adicione isso
        [Required]
        public int UsuarioId { get; set; }
    }
}