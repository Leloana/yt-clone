using Microsoft.AspNetCore.Http;
using System.ComponentModel.DataAnnotations;

namespace YtClone.DTOs
{
    public class UploadVideoDto
    {
        [Required]
        public IFormFile File { get; set; } = default!;

        // ADICIONE ESTA PROPRIEDADE
        [Required(ErrorMessage = "O arquivo de thumbnail é obrigatório.")]
        public IFormFile ThumbnailFile { get; set; } = default!;

        public string Titulo { get; set; } = string.Empty;
        public string Descricao { get; set; } = string.Empty;
        public int UsuarioId { get; set; }
    }
}