namespace prontucar.api.carros;

// Sem usuarioId: ele vem do token. Se viesse da tela, daria para cadastrar carros na conta de outra pessoa
public class CarroRequest
{
    public required string marca { get; init; }
    public required string modelo { get; init; }
    public required string finalPlaca { get; init; }
    public required int ano { get; init; }
    public required int kmAtual { get; init; }
}
