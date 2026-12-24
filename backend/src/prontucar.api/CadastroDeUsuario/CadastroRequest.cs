namespace prontucar.api.controller.CadastroDeUsuario;
public class CadastroDeUsuariosRequest
{
    public required string nome { get; init; }
    public required string email { get; init; }
    public required string senha { get; init; }
}