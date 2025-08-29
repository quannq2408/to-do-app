import express from 'express';
import authRouter from './authRoutes.js';
import taskRouter from './taskRoutes.js';

const router = express.Router();

// Debug - kiểm tra router có được import đúng không
console.log('authRouter:', typeof authRouter); // Phải là 'function'
console.log('taskRouter:', typeof taskRouter); // Phải là 'function'

router.use('/auth', authRouter);
router.use('/tasks', taskRouter);

export default router;