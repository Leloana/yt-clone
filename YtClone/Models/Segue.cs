using System.ComponentModel.DataAnnotations.Schema;

namespace YtClone.Models
{
    public class Segue
    {
        public int Id { get; set; }
        [ForeignKey("Usuario")]
        public int UsuarioSegueId { get; set; }
        public Usuario UsuarioSegue { get; set; } = null!;
        [ForeignKey("Usuario")]
        public int UsuarioSeguidoId { get; set; }
        public Usuario UsuarioSeguido { get; set; } = null!;

    }
}