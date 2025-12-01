using Microsoft.EntityFrameworkCore;
using YtClone.Models;

namespace YtClone.Data
{
    public interface IAppDbContext
    {
        DbSet<Video> Videos { get; set; }
        void UpdateVideo(Video video);
        DbSet<Usuario> Usuarios{ get; set; }
        void UpdateUsuario(Usuario User);
        DbSet<Comentario> Comentarios{ get; set; }
        void UpdateComentario(Comentario Comentario);
        DbSet<Curtida> Curtidas{ get; set; }
        void UpdateCurtidas(Curtida curtidas);
        DbSet<Segue> Segues { get; set; }
        void UpdateSegues(Segue Segue);
        Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
    }
}