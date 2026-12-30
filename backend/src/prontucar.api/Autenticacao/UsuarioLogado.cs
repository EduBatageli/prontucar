using System.Security.Claims;
using Microsoft.IdentityModel.JsonWebTokens;

namespace prontucar.api.autenticacao;

public static class UsuarioLogado
{
    // O id vem do token, então não aparece no endereço e ninguém consegue trocá-lo
    public static Guid PegarId(this ClaimsPrincipal usuario)
    {
        return Guid.Parse(usuario.FindFirst(JwtRegisteredClaimNames.Sub)!.Value);
    }
}
