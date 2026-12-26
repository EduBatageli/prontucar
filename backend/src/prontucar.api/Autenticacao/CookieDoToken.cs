namespace prontucar.api.autenticacao;

// O token viaja em um cookie que o navegador guarda e envia sozinho
public static class CookieDoToken
{
    public const string Nome = "prontucar_token";

    public static void Gravar(HttpContext contexto, string token)
    {
        var opcoes = Opcoes(contexto);
        opcoes.MaxAge = TokenService.Validade;
        contexto.Response.Cookies.Append(Nome, token, opcoes);
    }

    public static void Apagar(HttpContext contexto)
    {
        contexto.Response.Cookies.Delete(Nome, Opcoes(contexto));
    }

    private static CookieOptions Opcoes(HttpContext contexto) => new()
    {
        HttpOnly = true,                    // o JavaScript da página não consegue ler
        SameSite = SameSiteMode.Strict,     // não é enviado em chamadas feitas por outros sites
        Secure = contexto.Request.IsHttps,  // com HTTPS, nunca viaja sem ele (no localhost não há HTTPS)
        Path = "/api"
    };
}
