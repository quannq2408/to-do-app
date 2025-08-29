// routes/userRoutes.js
import express from 'express';
import User from '../models/user.js';
import authMiddleware from '../middlewares/authMiddleware.js';

const userRouter = express.Router();

// Lấy thông tin user hiện tại
userRouter.get('/profile', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: `Server error: ${err.message}` });
  }
});

// Cập nhật thông tin user
userRouter.put('/profile', authMiddleware, async (req, res) => {
  try {
    const { username } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id, 
      { username }, 
      { new: true }
    ).select('-password');
    
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: `Server error: ${err.message}` });
  }
});

export default userRouter;