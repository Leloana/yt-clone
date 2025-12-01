using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Internal;
using YtClone.Models;

namespace YtClone.Data
{
    public class AppDbContext : DbContext, IAppDbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
        public DbSet<Usuario> Usuarios { get; set; }
        public DbSet<Video> Videos { get; set; }
        public DbSet<Comentario> Comentarios { get; set; }
        public DbSet<Curtida> Curtidas { get; set; }
        public DbSet<Segue> Segues { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            //Usuario.Nome: Not Null + Unique
            modelBuilder.Entity<Usuario>()
                .HasIndex(u => u.Nome)
                .IsUnique();

            modelBuilder.Entity<Usuario>()
                .Property(u => u.Nome)
                .IsRequired();

            modelBuilder.Entity<Usuario>()
                .Property(u => u.SenhaHash)
                .IsRequired();

            // 1. Deletar os VÍDEOS do usuário
            modelBuilder.Entity<Usuario>()
                .HasMany(u => u.Videos)
                .WithOne(v => v.Usuario)
                .HasForeignKey(v => v.UsuarioId)
                .OnDelete(DeleteBehavior.Cascade); 

            // 2. Deletar os COMENTÁRIOS feitos pelo usuário em outros vídeos
            modelBuilder.Entity<Usuario>()
                .HasMany(u => u.Comentarios)
                .WithOne(c => c.Usuario)
                .HasForeignKey(c => c.UsuarioId)
                .OnDelete(DeleteBehavior.Cascade);

            // 3. Deletar as CURTIDAS feitas pelo usuário
            modelBuilder.Entity<Usuario>()
                .HasMany(u => u.Curtidas)
                .WithOne(c => c.Usuario)
                .HasForeignKey(c => c.UsuarioId)
                .OnDelete(DeleteBehavior.Cascade);

            //Video = Titulo Descricao Url: Not Null
            modelBuilder.Entity<Video>()
                .Property(v => v.Titulo)
                .IsRequired();

            modelBuilder.Entity<Video>()
                .Property(v => v.Descricao)
                .IsRequired();

            modelBuilder.Entity<Video>()
                .Property(v => v.Url)
                .IsRequired();

            modelBuilder.Entity<Video>()
                .HasOne(v => v.Usuario)
                .WithMany(u => u.Videos) // Mude WithMany() para WithMany(u => u.Videos)
                .HasForeignKey(v => v.UsuarioId)
                .OnDelete(DeleteBehavior.Cascade);

            //Comentario = Texto not null
            modelBuilder.Entity<Comentario>()
                .Property(c => c.Texto)
                .IsRequired();

            modelBuilder.Entity<Comentario>()
                .HasOne(c => c.Video)
                .WithMany(v => v.Comentarios) // Se você adicionou a propriedade de navegação
                .HasForeignKey(c => c.VideoId)
                .OnDelete(DeleteBehavior.Cascade);

            //Curtida
            modelBuilder.Entity<Curtida>()
               .HasIndex(c => new { c.UsuarioId, c.VideoId })
               .IsUnique();

            modelBuilder.Entity<Curtida>()
                .Property(c => c.Interacao)
                .HasConversion<int>(); // enum -> int (opcional, mas comum)

            modelBuilder.Entity<Curtida>()
                .HasOne(c => c.Video)
                .WithMany(v => v.Curtidas) // Se você adicionou a propriedade de navegação
                .HasForeignKey(c => c.VideoId)
                .OnDelete(DeleteBehavior.Cascade);

            //Segue
            modelBuilder.Entity<Segue>()
                .HasOne(s => s.UsuarioSegue)
                .WithMany(u => u.Seguindo)
                .HasForeignKey(s => s.UsuarioSegueId)
                .OnDelete(DeleteBehavior.NoAction); // <-- Mude aqui para NoAction

            modelBuilder.Entity<Segue>()
                .HasOne(s => s.UsuarioSeguido)
                .WithMany(u => u.Seguidores)
                .HasForeignKey(s => s.UsuarioSeguidoId)
                .OnDelete(DeleteBehavior.NoAction); // <-- Mude aqui também

            // Garante que a combinação de UsuarioSegueId e UsuarioSeguidoId seja única
            modelBuilder.Entity<Segue>()
                .HasIndex(s => new { s.UsuarioSegueId, s.UsuarioSeguidoId })
                .IsUnique();
        }
        public void UpdateVideo(Video video)
        {
            Entry(video).State = EntityState.Modified;
        }
        public void UpdateUsuario(Usuario User)
        {
            Entry(User).State = EntityState.Modified;
        }
        public void UpdateComentario(Comentario Comentario)
        {
            Entry(Comentario).State = EntityState.Modified;
        }
        public void UpdateCurtidas(Curtida Curtida)
        {
            Entry(Curtida).State = EntityState.Modified;
        }
        public void UpdateSegues(Segue Segue)
        {
            Entry(Segue).State = EntityState.Modified;
        }
    }
}