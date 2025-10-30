import type { Request, Response } from 'express';
import * as PessoaFisicaService from '../services/pessoaFisica.service.js';

export async function list(req: Request, res: Response) {
  const pessoas = await PessoaFisicaService.list();
  res.json(pessoas);
}

export const getById = async (req: Request, res: Response) => {
  const pessoa_id = String(req.params.id);
  const pessoa = await PessoaFisicaService.getById(pessoa_id);
  
  if (!pessoa) {
    return res.status(404).json({ message: 'Pessoa Física não encontrada' });
  }
  
  res.json(pessoa);
};

export const create = async (req: Request, res: Response) => {
  const { pessoa_id, nome, rg, cpf, data_nascimento } = req.body;
  
  if (!nome || !cpf) {
    return res.status(400).json({
      message: 'Nome e CPF são obrigatórios',
    });
  }
  
  try {
    const user = await PessoaFisicaService.create({
      pessoa_id, 
      nome, 
      rg, 
      cpf, 
      data_nascimento
    });
    
    res.status(201).json(user);
  } catch (error: any) {
    res.status(500).json({ message: 'Erro ao criar pessoa física', error: error.message });
  }
};

export const update = async (req: Request, res: Response) => {
  const pessoa_id = String(req.params.id);
  const { nome, rg, cpf, data_nascimento } = req.body;
  
  try {
    const pessoa = await PessoaFisicaService.update(pessoa_id, {
      nome,
      rg,
      cpf,
      data_nascimento: data_nascimento ? new Date(data_nascimento) : null,
    });
    
    res.json(pessoa);
  } catch (error: any) {
    if (error?.code === 'P2025') {
      return res.status(404).json({ message: 'Pessoa Física não encontrada' });
    }
    throw error;
  }
};

export const remove = async (req: Request, res: Response) => {
  const pessoa_id = String(req.params.id);
  
  try {
    await PessoaFisicaService.remove(pessoa_id);
    res.status(204).send();
  } catch (error: any) {
    if (error?.code === 'P2025') {
      return res.status(404).json({ message: 'Pessoa Física não encontrada' });
    }
    throw error;
  }
};