using System.Security.Claims;
using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.IdentityModel.Tokens;

namespace prontucar.api.autenticacao;

public class TokenService(SymmetricSecurityKey chave)
{
    public static readonly TimeSpan Validade = TimeSpan.FromHours(1);

    // Equivale ao jwt.sign({ sub: id }, chave, { expiresIn: '1h' }) do Node.
    // O conteúdo do token pode ser lido por qualquer um: nunca coloque dados secretos nele.
    public string Gerar(Guid usuarioId)
    {
        var dados = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity([new Claim(JwtRegisteredClaimNames.Sub, usuarioId.ToString())]),
            Expires = DateTime.UtcNow.Add(Validade),
            SigningCredentials = new SigningCredentials(chave, SecurityAlgorithms.HmacSha256)
        };

        return new JsonWebTokenHandler().CreateToken(dados);
    }
}
