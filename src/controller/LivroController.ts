import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Livro } from "../entity/Livro";

export class LivroController {
    private livroRepository = AppDataSource.getRepository(Livro);

    // POST - Criar Livro
    async create(req: Request, res: Response) {
        try {
            const { titulo, autor, isbn, anoPublicacao, disponivel } = req.body;
            
            // Validação simples
            if (!titulo || !autor || !isbn) {
                return res.status(400).json({ message: "Dados obrigatórios faltando" });
            }

            const livro = this.livroRepository.create({
                titulo, autor, isbn, anoPublicacao, disponivel
            });

            await this.livroRepository.save(livro);
            return res.status(201).json(livro);
        } catch (error) {
            return res.status(500).json({ message: "Erro ao criar livro" });
        }
    }

    // GET - Listar Todos
    async getAll(req: Request, res: Response) {
        try {
            const livros = await this.livroRepository.find();
            return res.json(livros);
        } catch (error) {
            return res.status(500).json({ message: "Erro ao buscar livros" });
        }
    }

    // GET - Buscar por ID
    async getOne(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const livro = await this.livroRepository.findOneBy({ id: Number(id) });
            
            if (!livro) {
                return res.status(404).json({ message: "Livro não encontrado" });
            }
            return res.json(livro);
        } catch (error) {
            return res.status(500).json({ message: "Erro ao buscar livro" });
        }
    }

    // PUT - Atualizar
    async update(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const livro = await this.livroRepository.findOneBy({ id: Number(id) });

            if (!livro) {
                return res.status(404).json({ message: "Livro não encontrado" });
            }

            this.livroRepository.merge(livro, req.body);
            const result = await this.livroRepository.save(livro);
            return res.json(result);
        } catch (error) {
            return res.status(500).json({ message: "Erro ao atualizar livro" });
        }
    }

    // DELETE - Deletar
    async remove(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const result = await this.livroRepository.delete(id);

            if (result.affected === 0) {
                return res.status(404).json({ message: "Livro não encontrado" });
            }
            return res.status(204).send();
        } catch (error) {
            return res.status(500).json({ message: "Erro ao deletar livro" });
        }
    }
}