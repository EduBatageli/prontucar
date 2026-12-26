# Débito técnico: IP do cliente atrás do nginx

- **Status:** pendente
- **Registrado em:** 26/12/2026
- **Quando resolver:** antes de colocar o nginx (ou outro proxy, como o Cloudflare) na frente da API

## Situação atual

O login aceita 5 tentativas por IP a cada 10 minutos. Acima disso, a API responde 429. O limite fica no `Program.cs`, na política `login`, e usa o IP de quem abriu a conexão (`RemoteIpAddress`).

Hoje o navegador chama a API direto. O nginx do `frontend` só entrega as telas, então não interfere.

## Problema

Com um proxy no meio, quem abre a conexão com a API é o proxy:

```
hoje:       navegador (200.1.2.3) → API             a API vê 200.1.2.3
com nginx:  navegador (200.1.2.3) → nginx → API     a API vê o IP do nginx
```

Todos os usuários passariam a dividir o mesmo limite. Bastariam 5 tentativas de login, somando todo mundo, para bloquear o login do sistema inteiro.

## O que fazer

### 1. No nginx, enviar o IP real

```nginx
proxy_set_header X-Forwarded-For $remote_addr;
proxy_set_header X-Forwarded-Proto $scheme;
```

O `$remote_addr` substitui o que o cliente tiver mandado nesse cabeçalho.

### 2. Na API, ler esse cabeçalho

É parecido com o `trust proxy` do Express. No `Program.cs`:

```csharp
using System.Net;
using Microsoft.AspNetCore.HttpOverrides;

builder.Services.Configure<ForwardedHeadersOptions>(options =>
{
    options.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
    options.KnownProxies.Add(IPAddress.Parse("IP_DO_NGINX"));
});

// antes de todos os outros app.Use...
app.UseForwardedHeaders();
```

No Docker, o IP do nginx pode mudar. Nesse caso, fixe o IP do container ou libere a rede dele em `KnownIPNetworks`.

### 3. Fechar o acesso direto à API

Só o nginx deve conseguir chamar a API.

## Cuidado

Não aceite o `X-Forwarded-For` de qualquer origem. Esse cabeçalho é só um texto: um atacante poderia inventar um IP a cada tentativa e nunca ser bloqueado. Por isso, a API deve confiar apenas no IP do nginx.

## Pronto quando

- [ ] Um IP bloqueado não impedir o login de outro IP.
- [ ] Enviar um `X-Forwarded-For` falso não liberar um IP bloqueado.
- [ ] Não for possível chamar a API sem passar pelo nginx.

## Avaliar junto

- **Contagem na memória:** ela zera quando a API reinicia. Com mais de uma cópia da API, cada uma teria a própria contagem.
- **Ataque com muitos IPs:** o limite por IP não impede que vários IPs ataquem a mesma conta.
