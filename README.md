# 📚 API Web Biblioteca - Gerenciamento de Livros

Este repositório contém a solução para o exercício da disciplina de **Arquitetura e Desenvolvimento Back-end**, focado na implementação de uma API RESTful para gerenciamento de uma biblioteca.

> **Ferramenta de Testes:** Os testes de requisição (endpoints) foram realizados utilizando o **Insomnia**.

## 📋 Sobre o Projeto

O projeto consiste em uma API desenvolvida em **TypeScript** com **Node.js** e **Express**, utilizando a arquitetura simplificada (Controller + Repository) e **TypeORM** com banco de dados **SQLite**.

A aplicação gerencia a entidade **Livro** permitindo operações completas de CRUD (Criar, Ler, Atualizar e Deletar).

## 🚀 Tecnologias Utilizadas

* **Linguagem:** TypeScript
* **Runtime:** Node.js
* **Framework:** Express.js
* **ORM:** TypeORM
* **Banco de Dados:** SQLite
* **Ferramenta de Teste:** Insomnia ou ThundeClient (Extensão do VSCODE)

## 📦 Como Rodar o Projeto

### Pré-requisitos
* Node.js instalado
* Git instalado

### Passo a passo

1.  **Clone o repositório**
    ```bash
    git clone [https://github.com/biancagsccabral/exercicio-api-biblioteca.git](https://github.com/biancagsccabral/exercicio-api-biblioteca.git)
    cd exercicio-api-biblioteca
    ```

2.  **Instale as dependências**
    ```bash
    npm install
    ```

3.  **Inicie o servidor**
    ```bash
    npm run dev
    ```
    
    O servidor iniciará na porta `3000` e o banco de dados `biblioteca.sqlite` será criado automaticamente.

## ⚡ Testando com Thunder Client (VS Code)

Para testar a API diretamente no VS Code, utilizamos a extensão **Thunder Client**.

1. Instale a extensão "Thunder Client" no VS Code.
2. Crie uma "New Request".
3. Configure a URL `http://localhost:3000/api/livros` e o método (GET, POST, etc.) conforme a tabela de rotas acima.

### Exemplos de JSON (Body)

**1. Criar Livro (POST)**
```json
{
  "titulo": "Clean Code",
  "autor": "Robert C. Martin",
  "isbn": "978-0132350884",
  "anoPublicacao": 2008,
  "disponivel": true
}
