using System.Linq;

namespace prontucar.domain.cadastro;

public class Usuario
{
    public Guid Id { get; private set; }
    public string Nome { get; private set; }
    public string Email { get; private set; }
    public string Senha { get; private set; }
    public DateTime DataDeCadastro { get; private set; }

    public Usuario(string nome, string email, string senha)
    {
        

        this.Id = Guid.NewGuid();
        this.Nome = nome;
        this.Email = email;
        this.Senha = senha;
        this.DataDeCadastro = DateTime.UtcNow;
        
    }

}