using System.ComponentModel;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

public enum TipoDeInteracao
{
    Nenhum,
    Gostei,
    NaoGostei
}

namespace YtClone.Models
{
    public class Curtida
    {
        public int Id { get; set; }
        public TipoDeInteracao Interacao { get; set; } = TipoDeInteracao.Nenhum;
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