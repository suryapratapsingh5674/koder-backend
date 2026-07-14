import express from 'express';
import { createUser, deleteUser, getAllUser, getUserById, health, updateUser } from '../controllers/user.controller.js';

const router = express.Router();

router.post('/users', createUser);
router.get('/users', getAllUser);
router.get('/users/:id', getUserById);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);
router.get('/health', health);

export default router;