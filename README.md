# MenuHub API

API REST desenvolvida para o gerenciamento do cardápio de um restaurante. O projeto permite consultar, cadastrar, atualizar e remover produtos, além de gerenciar categorias, ingredientes, adicionais e autenticação de usuários.

O MenuHub foi desenvolvido como projeto acadêmico, utilizando o módulo nativo `http` do Node.js, banco de dados MySQL e arquitetura em camadas.

## Tecnologias utilizadas

- **Node.js:** ambiente de execução JavaScript.
- **HTTP:** módulo nativo do Node.js para criação do servidor e gerenciamento das requisições.
- **MySQL 8:** sistema de gerenciamento do banco de dados.
- **mysql2:** biblioteca para conexão e consultas ao MySQL.
- **dotenv:** gerenciamento de variáveis de ambiente.
- **bcrypt:** criptografia de senhas.
- **Thunder Client:** ferramenta utilizada para testar os endpoints da API.

## Funcionalidades

- Listagem de produtos.
- Consulta de produto por ID.
- Filtro de produtos por categoria, nome e disponibilidade.
- Cadastro de produtos.
- Atualização de produtos.
- Exclusão de produtos.
- Consulta de produtos com suas respectivas categorias utilizando JOIN.
- Cadastro e autenticação de usuários.
- Controle de acesso por autenticação e nível de permissão.
- Armazenamento seguro de senhas com bcrypt.
- Gerenciamento de sessões por tokens.

## Requisitos

Para executar o projeto, é necessário ter instalado:

- Node.js.
- MySQL 8.
- Git (opcional, para clonar o repositório).

## Instalação e execução

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta do projeto:

```bash
cd menuhub
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar o banco de dados

No MySQL Workbench, execute os scripts na seguinte ordem:

1. `database/schema.sql`
2. `database/seed.sql`

O primeiro script cria a estrutura do banco de dados e suas tabelas. O segundo insere os dados iniciais utilizados nos testes.

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, seguindo o modelo do `.env.example`:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=menuhub
PORT=3000
```

Substitua `sua_senha` pela senha configurada no seu MySQL.

**Importante:** o arquivo `.env` contém informações privadas e não deve ser enviado ao GitHub.

### 5. Executar a API

```bash
npm run dev
```

Se a conexão com o banco de dados for realizada corretamente, o servidor apresentará as mensagens:

```text
MySQL conectado com sucesso!
MenuHub API running at http://localhost:3000
```

A API estará disponível em:

`http://localhost:3000`

## Estrutura do projeto

```text
menuhub/
├── database/
│   ├── schema.sql
│   └── seed.sql
│
├── docs/
│   ├── ado-2.md
│   ├── ado-3.md
│   ├── mer.png
│   ├── der.png
│   └── collection/
│       └── menuhub-thunder-collection.json
│
├── src/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── auth-controller.js
│   │   └── product-controller.js
│   │
│   ├── models/
│   │   ├── product-model.js
│   │   ├── user-model.js
│   │   └── session-model.js
│   │
│   ├── routes/
│   │   ├── index.js
│   │   ├── auth-routes.js
│   │   └── product-routes.js
│   │
│   ├── security/
│   │   └── auth.js
│   │
│   ├── utils/
│   │   ├── http.js
│   │   └── handle-error.js
│   │
│   └── server.js
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Arquitetura do projeto

O projeto utiliza uma arquitetura em camadas para separar as responsabilidades e facilitar a manutenção do código.

- **Config:** configurações de conexão com o banco de dados.
- **Routes:** definição das rotas e dos métodos HTTP aceitos.
- **Controllers:** tratamento das requisições, validação dos dados e definição das respostas.
- **Models:** comunicação com o banco de dados e execução das consultas SQL.
- **Security:** autenticação e verificação das permissões dos usuários.
- **Utils:** funções auxiliares para respostas HTTP, leitura do corpo das requisições e tratamento de erros.
- **Server:** inicialização do servidor HTTP.

A utilização dessa organização permite separar as regras de negócio, o acesso aos dados e o gerenciamento das requisições.

## Base URL

```text
http://localhost:3000
```

## Endpoints da API

### Produtos

| Método | Rota | Comportamento esperado |
|---|---|---|
| GET | `/products` | Lista todos os produtos. Status 200. |
| GET | `/products?category_id=1` | Filtra produtos por categoria. Status 200. |
| GET | `/products?search=Burger` | Filtra produtos pelo nome. Status 200. |
| GET | `/products?available=true` | Lista produtos disponíveis. Status 200. |
| GET | `/products?available=false` | Lista produtos indisponíveis. Status 200. |
| GET | `/products/:id` | Retorna um produto pelo ID. Status 200 ou 404. |
| GET | `/products/details` | Retorna produtos com informações das categorias utilizando JOIN. Status 200. |
| POST | `/products` | Cadastra um produto. Status 201. |
| PUT | `/products/:id` | Atualiza um produto. Status 200 ou 404. |
| DELETE | `/products/:id` | Remove um produto. Status 204 ou 404. |

### Autenticação

| Método | Rota | Comportamento esperado |
|---|---|---|
| POST | `/auth/register` | Cadastra um novo usuário. Status 201. |
| POST | `/auth/login` | Autentica o usuário e retorna um token. Status 200. |

## Exemplos de requisições

### Cadastro de produto

**POST** `/products`

```json
{
  "category_id": 1,
  "name": "Chicken Burger",
  "description": "Hambúrguer artesanal de frango com queijo",
  "price": 28.90,
  "image_url": null,
  "is_available": true
}
```

### Atualização de produto

**PUT** `/products/1`

```json
{
  "category_id": 1,
  "name": "Classic Burger Especial",
  "description": "Pão brioche, carne artesanal e cheddar",
  "price": 29.90,
  "image_url": null,
  "is_available": true
}
```

### Cadastro de usuário

**POST** `/auth/register`

```json
{
  "name": "Maria Silva",
  "email": "maria@menuhub.com",
  "password": "Senha123456"
}
```

### Login

**POST** `/auth/login`

```json
{
  "email": "maria@menuhub.com",
  "password": "Senha123456"
}
```

O login retorna um token de autenticação que deve ser enviado no cabeçalho `Authorization` das requisições protegidas.

Formato:

```text
Authorization: Bearer SEU_TOKEN
```

## Autenticação e permissões

O MenuHub utiliza autenticação baseada em tokens.

As senhas são armazenadas com hash gerado pelo bcrypt. Os tokens de sessão são gerados aleatoriamente e armazenados no banco de dados em formato hash.

Existem dois níveis de usuário:

- **user:** pode realizar operações permitidas sem privilégios administrativos.
- **admin:** possui permissão para cadastrar, atualizar e excluir produtos.

As rotas de escrita de produtos exigem autenticação e permissão de administrador.

## Status HTTP utilizados

| Status | Significado |
|---|---|
| 200 | Requisição realizada com sucesso. |
| 201 | Registro criado com sucesso. |
| 204 | Registro removido com sucesso, sem conteúdo na resposta. |
| 400 | Dados inválidos ou requisição incorreta. |
| 401 | Usuário não autenticado. |
| 403 | Usuário sem permissão para realizar a operação. |
| 404 | Rota ou registro não encontrado. |
| 405 | Método HTTP não permitido para a rota. |
| 500 | Erro interno inesperado do servidor. |

## Banco de dados

O banco de dados `menuhub` possui oito tabelas:

- `users`: armazena os usuários.
- `sessions`: armazena as sessões de autenticação.
- `categories`: armazena as categorias dos produtos.
- `products`: armazena os produtos do cardápio.
- `ingredients`: armazena os ingredientes.
- `product_ingredients`: relaciona produtos e ingredientes.
- `additions`: armazena os adicionais disponíveis.
- `product_additions`: relaciona produtos e adicionais.

Os relacionamentos entre as tabelas utilizam chaves primárias e estrangeiras, garantindo a integridade dos dados.

## Testes

Os endpoints foram testados utilizando o Thunder Client, com requisições HTTP e envio de dados no formato JSON.

A coleção de testes está disponível em:

`docs/collection/menuhub-thunder-collection.json`

## Documentação do modelo de dados

Os modelos conceitual e lógico do banco de dados estão disponíveis na pasta `docs/`:

- `mer.png`: Modelo Entidade-Relacionamento.
- `der.png`: Diagrama Entidade-Relacionamento.

## Referências

NODE.JS. **Node.js documentation**. Disponível em: https://nodejs.org/docs/latest/api/. Acesso em: 9 dez. 2026.

MYSQL. **MySQL 8.0 Reference Manual**. Disponível em: https://dev.mysql.com/doc/refman/8.0/en/. Acesso em: 9 dez. 2026.

NPM. **mysql2**. Disponível em: https://www.npmjs.com/package/mysql2. Acesso em: 9 dez. 2026.

NPM. **dotenv**. Disponível em: https://www.npmjs.com/package/dotenv. Acesso em: 9 dez. 2026.

NPM. **bcrypt**. Disponível em: https://www.npmjs.com/package/bcrypt. Acesso em: 9 dez. 2026.

## Declaração de uso de inteligência artificial

Foi utilizada a ferramenta ChatGPT, da OpenAI, como apoio durante o desenvolvimento do projeto, auxiliando na compreensão de conceitos, organização da arquitetura, identificação de erros, revisão de código e elaboração da documentação. A implementação, os testes e a validação das funcionalidades foram realizados sem apoio.
