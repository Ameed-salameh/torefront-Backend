import supertest from 'supertest';
import app from '../../src/app';
import { resetDatabase } from '../helpers/db';

const request = supertest(app);

const createAuthUser = async (): Promise<string> => {
  const res = await request.post('/users').send({
    first_name: 'ProductAuth',
    last_name: 'User',
    password: 'secret123'
  });

  return res.body.token;
};

describe('Products Endpoints', (): void => {
  beforeEach(async (): Promise<void> => {
    await resetDatabase();
  });

  it('POST /products creates a product when authenticated', async (): Promise<void> => {
    const token = await createAuthUser();

    const res = await request
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Phone', price: 600, category: 'Electronics' });

    expect(res.status).toBe(201);
    expect(res.body.name).toBe('Phone');
  });

  it('GET /products returns products', async (): Promise<void> => {
    const token = await createAuthUser();
    await request
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Tablet', price: 350, category: 'Electronics' });

    const res = await request.get('/products');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(1);
  });

  it('GET /products/:id returns one product', async (): Promise<void> => {
    const token = await createAuthUser();
    const created = await request
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Watch', price: 200, category: 'Wearable' });

    const productId = created.body.id;
    const res = await request.get(`/products/${productId}`);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(productId);
  });

  it('PUT /products/:id updates a product when authenticated', async (): Promise<void> => {
    const token = await createAuthUser();
    const created = await request
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Headphones', price: 120, category: 'Audio' });

    const productId = created.body.id;
    const res = await request
      .put(`/products/${productId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ price: 140 });

    expect(res.status).toBe(200);
    expect(Number(res.body.price)).toBe(140);
  });

  it('DELETE /products/:id deletes a product when authenticated', async (): Promise<void> => {
    const token = await createAuthUser();
    const created = await request
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Speaker', price: 180, category: 'Audio' });

    const productId = created.body.id;
    const res = await request.delete(`/products/${productId}`).set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(productId);
  });
});
