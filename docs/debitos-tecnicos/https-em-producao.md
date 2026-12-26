# Débito técnico: HTTPS em produção

- **Status:** pendente
- **Registrado em:** 26/12/2026
- **Quando resolver:** antes de publicar o sistema na internet

## Situação atual

O sistema roda só no computador, em `http://localhost`, sem HTTPS. O login grava o token em um cookie `HttpOnly` com `SameSite=Strict`. A marca `Secure`, que proíbe enviar o cookie sem HTTPS, só é ligada quando a API recebe a chamada por HTTPS (veja `CookieDoToken.cs`).

## Problema

Sem HTTPS, quem estiver na mesma rede pode ler a senha e o cookie no caminho e entrar na conta da pessoa.

Se o nginx receber o HTTPS e repassar em HTTP, a API vai achar que a conexão não é segura e **não vai ligar o `Secure`**.

## O que fazer

1. Configurar o certificado no nginx e redirecionar HTTP para HTTPS.
2. Fazer a API ler o `X-Forwarded-Proto`, como explicado em [ip-atras-do-nginx.md](ip-atras-do-nginx.md).
3. Trocar os endereços fixos: a API em `frontend/src/api.js` e as origens do CORS no `Program.cs`.
4. Manter as telas e a API no mesmo site, como `prontucar.com` e `api.prontucar.com`. Em sites diferentes, o `SameSite=Strict` impede o envio do cookie.

## Pronto quando

- [ ] Abrir o endereço com `http://` redirecionar para `https://`.
- [ ] O cookie `prontucar_token` aparecer com `Secure` e `HttpOnly` no inspetor do navegador.
- [ ] O login continuar funcionando depois de recarregar a página.
