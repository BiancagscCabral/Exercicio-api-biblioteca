import "reflect-metadata";
import express from "express";
import { AppDataSource } from "./data-source";
import { LivroController } from "./controller/LivroController";

const app = express();
app.use(express.json());

const livroController = new LivroController();

// Inicializa a conexão com o banco
AppDataSource.initialize().then(() => {
    console.log("Banco de dados conectado!");

    // Rotas
    app.post("/api/livros", (req, res) => livroController.create(req, res));
    app.get("/api/livros", (req, res) => livroController.getAll(req, res));
    app.get("/api/livros/:id", (req, res) => livroController.getOne(req, res));
    app.put("/api/livros/:id", (req, res) => livroController.update(req, res));
    app.delete("/api/livros/:id", (req, res) => livroController.remove(req, res));

    // Inicia o servidor na porta 3000
    app.listen(3000, () => {
        console.log("Servidor rodando em http://localhost:3000");
    });

}).catch(error => console.log("Erro ao conectar no banco:", error));