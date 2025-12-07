# API Web Biblioteca - Exercício Individual

Este repositório contém a solução para o exercício de **Arquitetura e Desenvolvimento Back-end**, focado na implementação de uma API RESTful para gerenciamento de livros.

## 📋 Sobre o Projeto
O projeto consiste em uma API desenvolvida em **TypeScript** com **Node.js** e **Express**, utilizando a arquitetura simplificada (Controller + Repository) e **TypeORM** com banco de dados **SQLite**.

### Funcionalidades (CRUD)
A API permite as seguintes operações na entidade **Livro**:
- **POST** `/api/livros`: Cadastrar um novo livro.
- **GET** `/api/livros`: Listar todos os livros.
- **GET** `/api/livros/{id}`: Buscar detalhes de um livro específico.
- **PUT** `/api/livros/{id}`: Atualizar informações de um livro.
- **DELETE** `/api/livros/{id}`: Remover um livro.

## 🚀 Tecnologias Utilizadas
- Node.js & TypeScript
- Express.js
- TypeORM (Data Mapper/Repository pattern)
- SQLite3

## 📦 Como Rodar o Projeto

1. **Clone o repositório**
   ```bash
   git clone [https://github.com/biancagsccabral/exercicio-api-biblioteca.git](https://github.com/biancagsccabral/exercicio-api-biblioteca.git)
   cd exercicio-api-biblioteca