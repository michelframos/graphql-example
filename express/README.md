# Api com GrahQL

A presente API tem a intenção de o uso do GraphQL, principalmente para aqueles que estão iniciando no mundo do GraphQL.

## Banco de Dados

A api usa o banco de dados SQLITE3 para armazenar os dados.

## Estrutura de Pastas

A estutura foi pensada de modo modular, para que seja fácil adicionar novos módulos e neste exelplo consta apenas o módulo de Contatos.

A estrutura de pastas é dividida da seguinte forma:

- `src/graphql/modules`: Módulos do GraphQL
- `src/graphql/modules/contacts`: Módulo de contatos
- `src/graphql/modules/contacts/contacts.gql`: Schema GraphQL do módulo de contatos
- `src/graphql/modules/contacts/contacts.resolver.js`: Resolvers GraphQL do módulo de contatos
- `src/database`: Banco de dados
- `src/database/knex.js`: Configuração do banco de dados
- `src/database/migrations`: Migrations do banco de dados
- `src/index.js`: Index da aplicação

## Como rodar

1. Clone o repositório
2. Rode o comando `npm install` para instalar as dependências
3. Rode o comando `npm run dev` para rodar a aplicação

## Como usar

1. Acesse a URL http://localhost:5000/graphql

Obs: a porta pode ser alterada no arquivo index.js na raiz do projeto.

## Recursos

O módulo de contatos oferece os seguintes recursos:

- Listar todos os contatos

  ```graphql
  query {
      contacts {
          id
          name
          phones {
              id
              type
              number
          }
          addresses {
              id
              street
              state
              city
              zipCode
          }
      }
  }
  ```

- Buscar um contato pelo id

  ```graphql
  query {
      contact(id: 1) {
          id
          name
          phones {
              id
              type
              number
          }
          addresses {
              id
              street
              state
              city
              zipCode
          }
      }
  }
  ```

- Adicionar um contato

  ```graphql
  mutation {
      addContact(input: {
          name: "John Doe"
          phones: [
              {
                  type: "mobile"
                  number: "123456789"
              }
          ]
          addresses: [
              {
                  street: "123 Main St"
                  state: "CA"
                  city: "Los Angeles"
                  zipCode: "12345"
              }
          ]
      }) {
          id
          name
          phones {
              id
              type
              number
          }
          addresses {
              id
              street
              state
              city
              zipCode
          }
      }
  }
  ```

- Editar um contato

  ```graphql
  mutation {
      editContact(id: 1, input: {
          name: "John Doe Updated"
          phones: [
              {
                  type: "mobile"
                  number: "123456789"
              }
          ]
          addresses: [
              {
                  street: "123 Main St"
                  state: "CA"
                  city: "Los Angeles"
                  zipCode: "12345"
              }
          ]
      }) {
          id
          name
          phones {
              id
              type
              number
          }
          addresses {
              id
              street
              state
              city
              zipCode
          }
      }
  }
  ```

- Remover um contato

  ```graphql
  mutation {
      deleteContact(id: 1)
  }
  ```
