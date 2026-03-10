import { Router } from 'express';
import * as userController from '../controllers/user.controller.js';

const router = Router();

router.get("/",userController.getAllUsers)
router.post('/', userController.createUser);
router.get('/:id', userController.getUserById);

export default router;
