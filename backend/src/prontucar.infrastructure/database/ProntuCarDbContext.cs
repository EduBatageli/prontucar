using Microsoft.EntityFrameworkCore;
using prontucar.domain.cadastro;
using prontucar.domain.carro;

namespace prontucar.infrastructure.Database;

public class ProntuCarDbContext : DbContext
{
    public ProntuCarDbContext(
        DbContextOptions<ProntuCarDbContext> options
    ) : base(options)
    {
    }

    public DbSet<Usuario> Usuarios { get; set; }
    public DbSet<Carro> Carros { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Usuario>()
            .HasIndex(u => u.Email)
            .IsUnique();

        modelBuilder.Entity<Carro>()
            .HasOne<Usuario>()
            .WithMany()
            .HasForeignKey(c => c.UsuarioId);
    }
}