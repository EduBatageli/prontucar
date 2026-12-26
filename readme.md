# Prontucar

Sistema para controle de carro: quilometragem, gastos, manutenções e revisões.

O projeto está no começo. Por enquanto, ele tem o cadastro e o login de usuário.

**Backend:** .NET 10, ASP.NET Core, Entity Framework Core, PostgreSQL 18 e BCrypt.

**Frontend:** React e Vite.

## Como rodar

Você precisa do [.NET 10 SDK](https://dotnet.microsoft.com/download), do [Docker](https://www.docker.com/) e do [Node.js](https://nodejs.org/).

### 1. Baixe o projeto

```bash
git clone https://github.com/EduBatageli/prontucar.git
cd prontucar
```

### 2. Defina os segredos

Gere a chave que assina os tokens de login:

```bash
openssl rand -base64 32
```

Crie um arquivo `.env` na raiz do projeto:

```
POSTGRES_PASSWORD=sua_senha
JWT_CHAVE=sua_chave
```

O `.env` está no `.gitignore` e não deve ser enviado ao GitHub.

### 3. Suba o banco

No `docker-compose.yml`, troque o caminho em `volumes` por uma pasta do seu computador. É nela que os dados ficam salvos. Depois:

```bash
docker compose up -d postgres
```

### 4. Configure os segredos da API

Fora do Docker, a API não lê o `.env`. Ela busca a conexão e a chave no `user-secrets`, que fica fora da pasta do projeto. Use os valores do passo 2:

```bash
cd backend
dotnet user-secrets set "ConnectionStrings:Default" "Host=localhost;Port=5432;Database=prontucar;Username=prontucar;Password=sua_senha" --project src/prontucar.api
dotnet user-secrets set "Jwt:Chave" "sua_chave" --project src/prontucar.api
```

### 5. Crie as tabelas

Ainda na pasta `backend`:

```bash
dotnet tool restore
dotnet ef database update -p src/prontucar.infrastructure -s src/prontucar.api
```

### 6. Rode a API

```bash
dotnet run --project src/prontucar.api
```

Ela fica disponível em `http://localhost:5049`.

### 7. Rode as telas

Em outro terminal, a partir da raiz do projeto:

```bash
cd frontend
npm install
npm run dev
```

Elas ficam disponíveis em `http://localhost:5173`.

## Rodar tudo no Docker

Depois dos passos 1 a 5, dá para trocar os passos 6 e 7 por um comando só, na raiz do projeto:

```bash
docker compose up -d --build
```

As telas ficam em `http://localhost:5173` e a API em `http://localhost:5049`. Como as portas são as mesmas, não use junto com o `dotnet run` e o `npm run dev`.

Para ver uma mudança no código, rode o comando de novo.

## Endpoints

### `POST /api/cadastro`

Cadastra um usuário.

```bash
curl -X POST http://localhost:5049/api/cadastro \
  -H "Content-Type: application/json" \
  -d '{"nome":"Maria","email":"maria@exemplo.com","senha":"Senha@123"}'
```

**200: usuário salvo**

```json
{
  "id": "744ce3ac-988b-4a0a-a25f-79ebe329cd63",
  "nome": "Maria",
  "email": "maria@exemplo.com",
  "dataDeCadastro": "2026-12-24T19:55:38.457645Z"
}
```

A data vem em UTC.

**400: dados inválidos**

```json
{ "erro": "A senha deve ter no mínimo 8 caracteres" }
```

A senha precisa ter no mínimo 8 caracteres, com letra maiúscula, letra minúscula, número e caractere especial. Só o hash dela é salvo no banco.

### `POST /api/login`

Confere o email e a senha e grava um token, válido por 1 hora, no cookie `prontucar_token`. O cookie é `HttpOnly`: o JavaScript da página não consegue ler.

No `curl`, `-c` salva o cookie em um arquivo:

```bash
curl -X POST http://localhost:5049/api/login \
  -c cookies.txt \
  -H "Content-Type: application/json" \
  -d '{"email":"maria@exemplo.com","senha":"Senha@123"}'
```

- **204:** login feito, sem corpo na resposta
- **401:** email ou senha inválidos
- **429:** muitas tentativas de login do mesmo IP

### `GET /api/meu-carro`

Devolve os carros do usuário logado, com os próximos cuidados e os gastos do mês. **Por enquanto, os dados são de exemplo e iguais para todos.**

O usuário é identificado pelo cookie, sem id no endereço. No `curl`, `-b` envia o cookie salvo:

```bash
curl http://localhost:5049/api/meu-carro -b cookies.txt
```

- **200:** `{ "carros": [{ "nome": "Honda Fit 2015", "kmAtual": 84320, ... }] }`
- **401:** sem login, ou com o token inválido ou vencido

### `POST /api/logout`

Apaga o cookie do login. Responde 204.

## Estrutura

```
frontend/                           # Telas de cadastro, login e Meu carro
backend/
└── src/
    ├── prontucar.api/              # Rotas, formato dos dados de entrada e saída
    ├── prontucar.service/          # Regras, como a validação da senha
    ├── prontucar.infrastructure/   # Banco de dados, migrations e hash de senha
    └── prontucar.domain/           # Entidades, como o Usuario
```

O caminho de um cadastro:

```
CadastroDeUsuario (api) → UsuarioService (service) → ProntuCarDbContext (infrastructure) → PostgreSQL
```

## Mudanças no banco

Ao alterar uma entidade, crie uma migration e aplique no banco, dentro de `backend/`:

```bash
dotnet ef migrations add NomeDaMudanca -p src/prontucar.infrastructure -s src/prontucar.api
dotnet ef database update -p src/prontucar.infrastructure -s src/prontucar.api
```

## Próximos passos

- [x] Impedir emails repetidos
- [ ] Validar o formato do email
- [x] Telas de cadastro e login
- [x] Login na API
- [x] Usar o token nas telas
- [ ] Cadastro de carros (hoje a tela Meu carro mostra dados de exemplo)
- [ ] Controle de quilometragem
- [ ] Testes
