namespace prontucar.api.login;
public class LoginDeUsuariosRequest
{
    public required string email { get; init; }
    public required string senha { get; init; }
}