# Digital Store API

[![CI - Testes Automatizados](https://github.com/devarthurlima/digital-store-api/actions/workflows/ci.yml/badge.svg)](https://github.com/devarthurlima/digital-store-api/actions/workflows/ci.yml)

API RESTful desenvolvida em Node.js com Express, Sequelize e MySQL para gerenciamento de usuários, autenticação JWT, categorias e catálogo de produtos.

## Tecnologias Utilizadas

- **Node.js** & **Express**
- **Sequelize ORM** & **MySQL**
- **JSON Web Token (JWT)** & **Bcrypt** para autenticação e criptografia de senhas
- **Jest** & **Supertest** para testes de integração
- **GitHub Actions** para integração contínua (CI)

## Pré-requisitos

- Node.js (v18 ou superior)
- MySQL (v8.0 ou superior)

## Instalação e Configuração

1. Clone o repositório:
   ```bash
   git clone https://github.com/devarthurlima/digital-store-api.git
   cd digital-store-api
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Configure as variáveis de ambiente copiando o arquivo `.env.example` para `.env` na raiz do projeto e ajustando os valores conforme seu ambiente:
   ```bash
   cp .env.example .env
   ```
   Exemplo de variáveis em `.env`:
   ```env
   PORT=3000
   CORS_ORIGIN=*
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_USER=root
   DB_PASS=sua_senha_aqui
   DB_NAME=digital_store
   DB_DIALECT=mysql
   JWT_SECRET=sua_chave_secreta_jwt_aqui
   ```

4. *(Opcional)* Popule o banco de dados com dados iniciais (usuário admin de teste, categorias e produtos):
   ```bash
   npm run seed
   ```
   > O script é idempotente: executá-lo novamente não duplica registros.
   > **Credenciais do usuário admin de teste:** `admin@digitalstore.com` / `Admin@123`

5. Inicie o servidor:
   ```bash
   npm start
   ```
   Para desenvolvimento com reinicialização automática:
   ```bash
   npm run dev
   ```

## Testes Automatizados

Para executar a suíte de testes de integração localmente (requer instância MySQL ativa):

```bash
npm test
```

Os testes também são executados automaticamente em nuvem via **GitHub Actions** a cada `push` ou `pull_request` nas branches principais.

## Endpoints da API

### Usuários e Autenticação
- `POST /v1/user` — Cadastra um novo usuário
- `POST /v1/user/token` — Autentica e retorna o token JWT + dados básicos do usuário (`id`, `firstname`, `surname`, `email`)
- `GET /v1/user/:id` — Retorna os dados de um usuário por ID
- `PUT /v1/user/:id` — Atualiza os dados do usuário *(requer token JWT)*
- `DELETE /v1/user/:id` — Remove um usuário *(requer token JWT)*

### Categorias
- `GET /v1/category/search` — Lista categorias com paginação (`limit`, `page`, `fields`, `use_in_menu`)
- `GET /v1/category/:id` — Busca categoria por ID
- `POST /v1/category` — Cria uma nova categoria *(requer token JWT)*
- `PUT /v1/category/:id` — Atualiza uma categoria *(requer token JWT)*
- `DELETE /v1/category/:id` — Remove uma categoria *(requer token JWT)*

### Produtos
- `GET /v1/product/search` — Busca produtos com filtros (`limit`, `page`, `match`, `category_ids`, `price-range`, `gender`, `option[id]`) e ordenação (`sort`: `price_asc`, `price_desc`, `name_asc`, `name_desc`, `newest`)
- `GET /v1/product/:id` — Retorna os detalhes completos de um produto (categorias, imagens e opções)
- `POST /v1/product` — Cadastra um produto completo *(requer token JWT)*
- `PUT /v1/product/:id` — Atualiza um produto e gerencia imagens/opções (`deleted: true`) *(requer token JWT)*
- `DELETE /v1/product/:id` — Remove um produto *(requer token JWT)*

### Exemplo de Resposta (`GET /v1/product/search?limit=1`)

```json
{
  "data": [
    {
      "id": 1,
      "enabled": true,
      "name": "Nike Free Run - Masculino",
      "slug": "nike-free-run-masculino",
      "gender": "Masculino",
      "stock": 25,
      "description": "Tênis de corrida leve com cabedal em malha respirável e amortecimento responsivo para treinos diários.",
      "price": 299.9,
      "price_with_discount": 219.9,
      "category_ids": [1],
      "images": [
        {
          "id": 1,
          "content": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85&auto=format&fit=crop"
        }
      ],
      "options": [
        {
          "id": 1,
          "title": "Tamanho",
          "shape": "square",
          "radius": 4,
          "type": "text",
          "values": ["39", "40", "41", "42", "43"]
        },
        {
          "id": 2,
          "title": "Cor",
          "shape": "circle",
          "radius": 0,
          "type": "color",
          "values": ["#D62828", "#1F1F1F", "#FFFFFF"]
        }
      ]
    }
  ],
  "total": 12,
  "limit": 1,
  "page": 1
}
```

## Front-end

Esta API integra-se com o projeto front-end da Digital Store, disponível no repositório:
[https://github.com/devarthurlima/digital-colege](https://github.com/devarthurlima/digital-colege)
