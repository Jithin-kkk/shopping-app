import { Router } from 'express';

const router = Router();

router.post('/login', (req, res) => {
  res.json({ token: 'jwt-token-sample', user: { id: 'u1', name: 'Aadhya', email: 'hello@luxmall.shop' } });
});

router.post('/register', (req, res) => {
  res.json({ token: 'jwt-token-sample', user: { id: 'u1', name: 'Aadhya', email: 'hello@luxmall.shop' } });
});

export default router;
