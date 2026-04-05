import dotenv from 'dotenv';
import { Application, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import verifyAuthToken from '../middleware/auth';
import { UserStore } from '../models/user';

dotenv.config();

const store = new UserStore();

const usersRoutes = (app: Application): void => {
  app.get('/users', verifyAuthToken, async (_req: Request, res: Response): Promise<void> => {
    try {
      const users = await store.index();
      res.json(users);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.get('/users/:id', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
    try {
      const user = await store.show(Number(req.params.id));

      if (!user) {
        res.status(404).json({ error: 'User not found' });
        return;
      }

      res.json(user);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.post('/users', async (req: Request, res: Response): Promise<void> => {
    try {
      const user = await store.create({
        first_name: req.body.first_name,
        last_name: req.body.last_name,
        password: req.body.password
      });

      const token = jwt.sign({ user }, process.env.TOKEN_SECRET as string);
      res.status(201).json({ token, user });
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.post('/users/authenticate', async (req: Request, res: Response): Promise<void> => {
    try {
      const user = await store.authenticate(req.body.first_name, req.body.password);

      if (!user) {
        res.status(401).json({ error: 'Invalid credentials' });
        return;
      }

      const token = jwt.sign({ user }, process.env.TOKEN_SECRET as string);
      res.json({ token, user });
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.put('/users/:id', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
    try {
      const updated = await store.update(Number(req.params.id), {
        first_name: req.body.first_name,
        last_name: req.body.last_name
      });

      if (!updated) {
        res.status(404).json({ error: 'User not found' });
        return;
      }

      res.json(updated);
    } catch (error) {
      res.status(400).json(error);
    }
  });

  app.delete('/users/:id', verifyAuthToken, async (req: Request, res: Response): Promise<void> => {
    try {
      const removed = await store.delete(Number(req.params.id));

      if (!removed) {
        res.status(404).json({ error: 'User not found' });
        return;
      }

      res.json(removed);
    } catch (error) {
      res.status(400).json(error);
    }
  });
};

export default usersRoutes;
