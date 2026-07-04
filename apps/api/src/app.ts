import express from 'express';
import productsRouter from './routes/products.routes';

const app = express();

app.use(express.json());

app.get('/', (_, res) => {
  res.json({
    message: 'Hello Express!',
  });
});

app.use('/products', productsRouter);

export default app;
