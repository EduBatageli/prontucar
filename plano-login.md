# Plano: login

São 4 partes. Peça a validação ao fim de cada uma, porque a próxima depende da anterior.

Branches: `feature/login` (partes 1 e 2) e `feature/token-jwt` (partes 3 e 4)

## Parte 1: email único

O login busca o usuário pelo email, então não pode haver dois iguais.

- [x] No `ValidarEmail`, devolver o email sem espaços nas pontas e em minúsculas (`Trim`, `ToLowerInvariant`).
- [x] No `ProntuCarDbContext`, sobrescrever o `OnModelCreating` e criar um índice único (`HasIndex` + `IsUnique`).
- [x] Criar a migration `EmailUnico` e aplicar. Se já houver emails repetidos na tabela, ela falha: apagar os repetidos antes.
- [x] No cadastro, verificar se o email já existe (`AnyAsync`) e devolver **409**.

Comandos da migration (dentro de `backend/`):

```bash
dotnet ef migrations add EmailUnico -p src/prontucar.infrastructure -s src/prontucar.api
dotnet ef database update -p src/prontucar.infrastructure -s src/prontucar.api
```

**Pronto quando:**

- [x] `edu@exemplo.com` e `EDU@exemplo.com` não puderem ser cadastrados juntos.

## Parte 2: conferir email e senha

- [x] Criar a pasta `Login` na `api`, com `LoginRequest` (email e senha) e `LoginController` (`POST /api/login`).
- [x] No `UsuarioService`, criar `Task<Guid?> LoginAsync(string email, string senha)`:
  1. ajustar o email como no cadastro;
  2. buscar o usuário (`FirstOrDefaultAsync`);
  3. se não achar, devolver `null`;
  4. conferir a senha com `hasher.Verificar`; se estiver errada, devolver `null`;
  5. se estiver certa, devolver o `Id` do usuário.
- [x] No controller, `null` vira **401** e sucesso vira **200**, sem o hash na resposta.

**Cuidados:**

- Usar a mesma mensagem para email inexistente e senha errada: "Email ou senha inválidos". Senão, dá para descobrir quem tem conta.
- Não comparar hashes com `==`: o salt muda a cada vez.
- Não usar `ValidarSenha` no login: ela é para criar senhas.

**Pronto quando:**

- [x] Login certo der 200.
- [x] Senha errada e email inexistente derem o mesmo 401.

## Parte 3: token JWT

É o `jsonwebtoken` do Node: prova que a pessoa já fez login.

- [x] Instalar `Microsoft.AspNetCore.Authentication.JwtBearer` na `api`.
- [x] Guardar uma chave aleatória de 32 bytes ou mais no `user-secrets`, nunca no `appsettings.json`.
- [x] Criar um `TokenService` na `api` que gere um token com o `Id` do usuário e validade de 1 hora. Registrar no `Program.cs`.
- [x] Fazer o login devolver o token.
- [x] Configurar `AddAuthentication().AddJwtBearer(...)` e pôr `app.UseAuthentication()` antes de `app.UseAuthorization()`.
- [x] Criar `GET /api/meu-carro` com `[Authorize]`, que identifica o usuário pelo token e devolve carros de exemplo.

**Pronto quando:**

- [x] `GET /api/meu-carro` der 401 sem token e 200 com ele.

A chave também está no `.env` e no `docker-compose.yml`, porque a API no container não lê o `user-secrets`.

## Parte 4: token nas telas

- [x] Guardar o token depois do login e abrir a tela Meu carro, no lugar da `/em-breve`.
- [x] No `api.js`, enviar o token no cabeçalho `Authorization: Bearer ...`.
- [x] Mandar para o login quem não tem token ou está com ele vencido (401).
- [x] Criar o botão "Sair", que apaga o token.

**Pronto quando:**

- [x] A tela Meu carro não abrir sem login.
- [x] Depois de "Sair", for preciso entrar de novo.

**Mudou depois:** o token saiu do navegador (`localStorage` e cabeçalho `Authorization`) e passou para um cookie `HttpOnly`, que o JavaScript não consegue ler. Quem apaga o cookie é o `POST /api/logout`.
