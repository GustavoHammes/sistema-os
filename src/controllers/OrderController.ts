import { Request, Response } from 'express';
import Order from '../models/Order';

export class OrderController {
    
    // CRIAR 
    async create(req: Request, res: Response) {
        try {
            const novaOrdem = new Order(req.body);
            await novaOrdem.save();
            res.status(201).json(novaOrdem);
        } catch (error) {
            res.status(400).json({ message: 'Erro ao criar ordem', error });
        }
    }

    // LER (Com filtros)
    async getAll(req: Request, res: Response) {
        try {
            const { titulo, status, prioridade, setor } = req.query;
            const filtro: any = {};

            // Implementação da pesquisa por título e filtros
            if (titulo) filtro.titulo = { $regex: titulo, $options: 'i' };
            if (status) filtro.status = status;
            if (prioridade) filtro.prioridade = prioridade;
            if (setor) filtro.setorSolicitante = { $regex: setor, $options: 'i' };

            const ordens = await Order.find(filtro);
            res.json(ordens);
        } catch (error) {
            res.status(500).json({ message: 'Erro ao buscar ordens', error });
        }
    }

    // ATUALIZAR 
    async update(req: Request, res: Response) {
        try {
            const ordemAtualizada = await Order.findByIdAndUpdate(
                req.params.id, 
                req.body, 
                { new: true }
            );
            res.json(ordemAtualizada);
        } catch (error) {
            res.status(500).json({ message: 'Erro ao atualizar ordem', error });
        }
    }

    // EXCLUIR
    async delete(req: Request, res: Response) {
        try {
            await Order.findByIdAndDelete(req.params.id);
            res.json({ message: 'Ordem de serviço removida com sucesso' });
        } catch (error) {
            res.status(500).json({ message: 'Erro ao excluir ordem', error });
        }
    }
}