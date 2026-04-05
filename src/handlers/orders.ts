import { Application, Request, Response } from 'express';
import verifyAuthToken from '../middleware/auth';
import { OrderStore } from '../models/order';

const store = new OrderStore();

const ordersRoutes = (app: Application): void => {
  app.post('/orders', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
    try {
      const order = await store.create({
        user_id: Number(req.body.user_id),
        status: req.body.status
      });

      res.status(201).json(order);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.get('/orders/:id', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
    try {
      const order = await store.show(Number(req.params.id));

      if (!order) {
        res.status(404).json({ error: 'Order not found' });
        return;
      }

      res.json(order);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.get('/orders/user/:userId', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
    try {
      const orders = await store.currentByUser(Number(req.params.userId));
      res.json(orders);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.put('/orders/:id/status', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
    try {
      const updated = await store.updateStatus(Number(req.params.id), req.body.status);

      if (!updated) {
        res.status(404).json({ error: 'Order not found' });
        return;
      }

      res.json(updated);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.post('/orders/:id/products', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
    try {
      const added = await store.addProduct({
        order_id: Number(req.params.id),
        product_id: Number(req.body.product_id),
        quantity: Number(req.body.quantity)
      });

      res.status(201).json(added);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.delete('/orders/:id', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
    try {
      const removed = await store.delete(Number(req.params.id));

      if (!removed) {
        res.status(404).json({ error: 'Order not found' });
        return;
      }

      res.json(removed);
    } catch (error) {
      res.status(400).json(error);
    }
  });
};

export default ordersRoutes;
