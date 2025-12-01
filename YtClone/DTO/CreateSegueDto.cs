using System.ComponentModel.DataAnnotations;

namespace YtClone.DTOs
{
    public class CreateSegueDto
    {
        [Required]
        public int UsuarioSegueId { get; set; }
        [Required]
        public int UsuarioSeguidoId { get; set; }
    }
}