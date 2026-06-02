# Exemplo de construção de um backend com GraphQL em Node + Express e Node + NestJS.

O projeto é apenas um exemplo básico de como construir uma API com GraphQL. Serão encontradas duas pastas, uma com o projeto em Node + Express e outra com o projeto em Node + NestJS, os projetos são idêncios em seus recursos.

## Quais os recursos da API?
A API é uma agenda de contatos que permite o cadastro de contatos com multiplos telefones e endereços. É possível tambem editar e excluir contatos.

## Porque GraphQL?
GraphQL é uma linguagem de consulta para APIs que permite manipular com muita liberdade tanto a forma que a consulta será realizada, podendo fazer consultas aninhadas, quanto os dados que serão retornados, o que pode representar maior eficiência no consumo de dados, tanto em relação ao volume de dados transferidos quanto ao número de requisições necessárias, principalmente quando comparado a uma API REST.

## Como utilizar a API?
A API pode ser utilizada de diversas formas, sendo possível interagir com ela através de ferramentas como o GraphiQL, que é um IDE para GraphQL, ou através de requisições HTTP com o método POST, passando o query como parâmetro no corpo da requisição.

## Como rodar os projetos?
Dentro de cada projeto está um README.md com as instruções de como instalar as dependências e rodar o projeto. Para este projeto, foi utilizado o SQLite como banco de dados, que é um banco de dados relacional que não requer um servidor separado. No entanto, os mesmos foram desenvolvidos de modo que pudessem ser facilmente adaptados para outros bancos de dados relacionais, como o PostgreSQL, MySQL, etc.