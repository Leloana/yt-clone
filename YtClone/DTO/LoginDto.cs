using System.ComponentModel.DataAnnotations;

namespace YtClone.DTOs
{
    public class LoginDto
    {
        [Required]
        public string Nome { get; set; } = string.Empty;
        [Required]
        public string SenhaHash { get; set; } = string.Empty;
    }
}