using Microsoft.EntityFrameworkCore;
using prontucar.domain.Usuario;
using prontucar.infrastructure.Database;
using prontucar.infrastructure.Security;

namespace prontucar.service.UsuarioService;

public class UsuarioService(PasswordHasher hasher, ProntuCarDbContext db)
{

    public string ValidarSenha(string senha)
    {

        if (string.IsNullOrWhiteSpace(senha))
        {
            throw new ArgumentException("A senha não pode ser vazio");
        }

        if (senha.Length < 8)
        {
            throw new ArgumentException("A senha deve ter no mínimo 8 caracteres");
        }

        if (!senha.Any(char.IsUpper))
        {
            throw new ArgumentException("A senha deve conter pelo menos uma letra maiúscula");
        }

        if (!senha.Any(char.IsLower))
        {
            throw new ArgumentException("A senha deve conter pelo menos uma letra minúscula");
        }

        if (!senha.Any(char.IsDigit))
        {
            throw new ArgumentException("A senha deve conter pelo menos um número");
        }

        if (!senha.Any(c => !char.IsLetterOrDigit(c)))
        {
            throw new ArgumentException("A senha deve conter pelo menos um caractere especial");
        }

        var senhaHash = hasher.Hash(senha);

        return senhaHash;
    }

    public string ValidarNome(string nome)
    {
        if (string.IsNullOrWhiteSpace(nome))
        {
            throw new ArgumentException("O nome não pode ser vazio");
        }

        return nome;

    }

    public string ValidarEmail(string email)
    {

        if (string.IsNullOrWhiteSpace(email))
        {
            throw new ArgumentException("O email não pode ser vazio");
        }

        return email.Trim().ToLowerInvariant();
    }
    
    public async Task<bool> EmailJaCadastradoAsync(string email)
    {
        return await db.Usuarios.AnyAsync(u => u.Email == email);
    }

    public async Task SalvarAsync(Usuario usuario)
    {
        db.Usuarios.Add(usuario);
        await db.SaveChangesAsync();
    }

    //public string VerificarHashDaSenhaLogin(string senha, string hash){}
}