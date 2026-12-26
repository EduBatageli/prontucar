using Microsoft.EntityFrameworkCore;
using prontucar.domain.cadastro;

namespace prontucar.infrastructure.Database;

public class ProntuCarDbContext : DbContext
{
    public ProntuCarDbContext(
        DbContextOptions<ProntuCarDbContext> options
    ) : base(options)
    {
    }

    public DbSet<Usuario> Usuarios { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Usuario>()
            .HasIndex(u => u.Email)
            .IsUnique();
    }
}