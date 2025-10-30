import { Prisma } from '@prisma/client';
import prisma from '../prisma/client.js';

type PessoaFisicaInput = {
  pessoa_id: string;
  nome: string ;
  rg?: string | null;
  cpf: string;
  data_nascimento?: Date | null;
};

export async function list() {
  return prisma.pessoaFisica.findMany({ 
    orderBy: { pessoa_id: 'asc' },
    include: { pessoa: true } 
  });
}

export async function getById(pessoa_id: string) {
  return prisma.pessoaFisica.findUnique({ 
    where: { pessoa_id },
    include: { pessoa: true } 
  });
}

export async function create(data: PessoaFisicaInput) {
  const { pessoa_id, nome, rg, cpf, data_nascimento } = data;
  
  return prisma.pessoaFisica.create({ 
    data: {
      pessoa: {
        connect: { id: pessoa_id }
      },
      nome: nome ?? null, 
      rg: rg ?? null,     
      cpf,
      data_nascimento: data_nascimento ?? null 
    }
  });
}

export async function update(
  pessoa_id: string,
  data: Prisma.PessoaFisicaUpdateInput
) {
  return prisma.pessoaFisica.update({
    where: { pessoa_id },
    data,
  });
}

export async function remove(pessoa_id: string) {
  return prisma.pessoaFisica.delete({ where: { pessoa_id } });
}