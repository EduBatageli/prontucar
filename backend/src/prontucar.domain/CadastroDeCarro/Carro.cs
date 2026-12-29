namespace prontucar.domain.carro;

public class Carro
{
    public Guid Id { get; private set; }
    public Guid UsuarioId { get; private set; }
    public string Marca { get; private set; }
    public string Modelo { get; private set; }
    public string FinalPlaca { get; private set; }
    public int Ano { get; private set; }
    public int KmAtual { get; private set; }
    public DateTime DataDeCadastro { get; private set; }

    public Carro(Guid usuarioId, string marca, string modelo, string finalPlaca, int ano, int kmAtual)
    {
        this.Id = Guid.NewGuid();
        this.UsuarioId = usuarioId;
        this.Marca = marca;
        this.Modelo = modelo;
        this.FinalPlaca = finalPlaca;
        this.Ano = ano;
        this.KmAtual = kmAtual;
        this.DataDeCadastro = DateTime.UtcNow;
    }
}
