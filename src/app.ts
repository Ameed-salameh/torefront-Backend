import bodyParser from 'body-parser';
import express, { Application, Request, Response } from 'express';
import ordersRoutes from './handlers/orders';
import productsRoutes from './handlers/products';
import usersRoutes from './handlers/users';

const app: Application = express();

app.use(bodyParser.json());

app.get('/', (_req: Request, res: Response): void => {
  res.json({ message: 'Storefront backend is running' });
});

usersRoutes(app);
productsRoutes(app);
ordersRoutes(app);

export default app;
