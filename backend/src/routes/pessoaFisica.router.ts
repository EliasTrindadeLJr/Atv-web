import { Router } from 'express';
import * as PessoaFisicaController from '../controllers/pessoaFisica.controller';

const router = Router();

router.get('/', PessoaFisicaController.list);
router.get('/:id', PessoaFisicaController.getById);
router.post('/', PessoaFisicaController.create);
router.put('/:id', PessoaFisicaController.update);
router.delete('/:id', PessoaFisicaController.remove);

export default router;