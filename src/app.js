import express from 'express';
import productRoutes from './routes/productRoutes.js';

const app = express();

app.use(express.json());

app.use('/api/products', productRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, _req, res, _next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }

  return res.status(500).json({ error: 'Internal server error' });
});

export default app;
