import supertest from 'supertest';
import app from '../../src/app';
import { resetDatabase } from '../helpers/db';

const request = supertest(app);

type AuthSeed = {
  token: string;
  userId: number;
  productId: number;
};

const createAuthSeedData = async (): Promise<AuthSeed> => {
  const userRes = await request.post('/users').send({
    first_name: 'OrderAuth',
    last_name: 'User',
    password: 'secret123'
  });

  const token = userRes.body.token as string;
  const userId = userRes.body.user.id as number;

  const productRes = await request
    .post('/products')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'Chair', price: 75, category: 'Furniture' });

  const productId = productRes.body.id as number;

  return { token, userId, productId };
};

describe('Orders Endpoints', (): void => {
  beforeEach(async (): Promise<void> => {
    await resetDatabase();
  });

  it('POST /orders creates an order', async (): Promise<void> => {
    const seed = await createAuthSeedData();

    const res = await request
      .post('/orders')
      .set('Authorization', `Bearer ${seed.token}`)
      .send({ user_id: seed.userId, status: 'active' });

    expect(res.status).toBe(201);
    expect(res.body.user_id).toBe(seed.userId);
  });

  it('GET /orders/:id returns an order', async (): Promise<void> => {
    const seed = await createAuthSeedData();
    const created = await request
      .post('/orders')
      .set('Authorization', `Bearer ${seed.token}`)
      .send({ user_id: seed.userId, status: 'active' });

    const orderId = created.body.id;
    const res = await request.get(`/orders/${orderId}`).set('Authorization', `Bearer ${seed.token}`);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(orderId);
  });

  it('GET /orders/user/:userId returns current user orders', async (): Promise<void> => {
    const seed = await createAuthSeedData();
    await request
      .post('/orders')
      .set('Authorization', `Bearer ${seed.token}`)
      .send({ user_id: seed.userId, status: 'active' });

    const res = await request
      .get(`/orders/user/${seed.userId}`)
      .set('Authorization', `Bearer ${seed.token}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(1);
  });

  it('PUT /orders/:id/status updates order status', async (): Promise<void> => {
    const seed = await createAuthSeedData();
    const created = await request
      .post('/orders')
      .set('Authorization', `Bearer ${seed.token}`)
      .send({ user_id: seed.userId, status: 'active' });

    const orderId = created.body.id;
    const res = await request
      .put(`/orders/${orderId}/status`)
      .set('Authorization', `Bearer ${seed.token}`)
      .send({ status: 'complete' });

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('complete');
  });

  it('POST /orders/:id/products adds a product to order', async (): Promise<void> => {
    const seed = await createAuthSeedData();
    const created = await request
      .post('/orders')
      .set('Authorization', `Bearer ${seed.token}`)
      .send({ user_id: seed.userId, status: 'active' });

    const orderId = created.body.id;
    const res = await request
      .post(`/orders/${orderId}/products`)
      .set('Authorization', `Bearer ${seed.token}`)
      .send({ product_id: seed.productId, quantity: 2 });

    expect(res.status).toBe(201);
    expect(res.body.order_id).toBe(orderId);
    expect(res.body.product_id).toBe(seed.productId);
  });

  it('DELETE /orders/:id deletes an order', async (): Promise<void> => {
    const seed = await createAuthSeedData();
    const created = await request
      .post('/orders')
      .set('Authorization', `Bearer ${seed.token}`)
      .send({ user_id: seed.userId, status: 'active' });

    const orderId = created.body.id;
    const res = await request.delete(`/orders/${orderId}`).set('Authorization', `Bearer ${seed.token}`);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(orderId);
  });
});
