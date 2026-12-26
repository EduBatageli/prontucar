# Plano: login

São 3 partes. Peça a validação ao fim de cada uma, porque a próxima depende da anterior.

Branch: `feature/login`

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

- [ ] Instalar `Microsoft.AspNetCore.Authentication.JwtBearer` na `api`.
- [ ] Guardar uma chave aleatória de 32 bytes ou mais no `user-secrets`, nunca no `appsettings.json`.
- [ ] Criar um `TokenService` na `api` que gere um token com o `Id` do usuário e validade de 1 hora. Registrar no `Program.cs`.
- [ ] Fazer o login devolver o token.
- [ ] Configurar `AddAuthentication().AddJwtBearer(...)` e pôr `app.UseAuthentication()` antes de `app.UseAuthorization()`.
- [ ] Criar `GET /api/usuarios/eu` com `[Authorize]`, que devolve o usuário logado.

**Pronto quando:**

- [ ] `GET /api/usuarios/eu` der 401 sem token e 200 com ele.
