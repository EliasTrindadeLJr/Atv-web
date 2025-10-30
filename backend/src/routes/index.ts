import { Router } from 'express';
import usersRouter from './users.router.js'
import authRouter from './auth.router.js'
import pessoaFisicaRouter from './pessoaFisica.router.js'

const router = Router();

router.use('/users', usersRouter);
router.use('/auth', authRouter);
router.use('/pessoa-fisica',pessoaFisicaRouter)

export default router;