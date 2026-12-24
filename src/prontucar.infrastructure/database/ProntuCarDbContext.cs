using Microsoft.EntityFrameworkCore;
using prontucar.domain.Usuario;

namespace prontucar.infrastructure.Database;

public class ProntuCarDbContext : DbContext
{
    public ProntuCarDbContext(
        DbContextOptions<ProntuCarDbContext> options
    ) : base(options)
    {
    }

    public DbSet<Usuario> Usuarios { get; set; }
}