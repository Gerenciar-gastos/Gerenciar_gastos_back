import { expensesController } from '@/controllers/expensesController';
import { authenticateToken } from '@/middlewares/authenticationTokenMiddleware';
import { requireAdmin } from '@/middlewares/requireAdminMiddleware';
import { validateBody } from '@/middlewares/validationMiddlewere';
import { validatePurchases } from '@/schemas/addexpensesSchemas';
import { Router } from 'express';

const expensesRouter = Router();

expensesRouter
    .post('/', authenticateToken, requireAdmin, validateBody(validatePurchases), expensesController.addexpensesPost)
    .delete('/:id', authenticateToken, expensesController.deleteExpensesDelete)
    .put('/', authenticateToken, expensesController.updateExpesesPut )

export { expensesRouter };