import { Router } from 'express';
import { userLogin, adminLogin } from '../controllers/authController.js';
import { authRequired } from '../middleware/auth.js';

const router = Router();

router.post('/demo-login', userLogin);
router.post('/login', adminLogin);
router.get('/me', authRequired, (req, res) => res.json({ user: req.user }));

export default router;