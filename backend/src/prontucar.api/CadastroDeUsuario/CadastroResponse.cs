namespace prontucar.api.controller.CadastroDeUsuario;

public class CadastroResponse
{
    public required Guid Id { get; init; }
    public required string Nome { get; init; }
    public required string Email { get; init; }
    public required DateTime DataDeCadastro { get; init; }
}
