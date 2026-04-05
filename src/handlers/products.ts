import { Application, Request, Response } from 'express';
import verifyAuthToken from '../middleware/auth';
import { ProductStore } from '../models/product';

const store = new ProductStore();

const productsRoutes = (app: Application): void => {
  app.get('/products', async (_req: Request, res: Response): Promise<void> => {
    try {
      const products = await store.index();
      res.json(products);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.get('/products/:id', async (req: Request, res: Response): Promise<void> => {
    try {
      const product = await store.show(Number(req.params.id));

      if (!product) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }

      res.json(product);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.post('/products', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
    try {
      const product = await store.create({
        name: req.body.name,
        price: Number(req.body.price),
        category: req.body.category
      });

      res.status(201).json(product);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.put('/products/:id', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
    try {
      const updated = await store.update(Number(req.params.id), {
        name: req.body.name,
        price: req.body.price !== undefined ? Number(req.body.price) : undefined,
        category: req.body.category
      });

      if (!updated) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }

      res.json(updated);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.delete('/products/:id', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
    try {
      const removed = await store.delete(Number(req.params.id));

      if (!removed) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }

      res.json(removed);
    } catch (error) {
      res.status(400).json(error);
    }
  });
};

export default productsRoutes;
