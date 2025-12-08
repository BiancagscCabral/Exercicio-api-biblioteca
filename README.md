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
* **Ferramenta de Teste:** Insomnia ou ThunderClient (Extensão do VScode)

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

---

## 🟣 Testando com o Insomnia ou Thunder Client

Para testar a API, você pode importar as rotas no **Insomnia** ou criar manualmente as requisições no **ThunderClient (Dentro do VsCode)** conforme a tabela abaixo:

**URL Base:** `http://localhost:3000`

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| **POST** | `/api/livros` | Cadastra um novo livro |
| **GET** | `/api/livros` | Lista todos os livros cadastrados |
| **GET** | `/api/livros/{id}` | Busca os detalhes de um livro pelo ID |
| **PUT** | `/api/livros/{id}` | Atualiza os dados de um livro |
| **DELETE** | `/api/livros/{id}` | Remove um livro do sistema |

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
