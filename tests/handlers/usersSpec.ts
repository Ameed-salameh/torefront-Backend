import supertest from 'supertest';
import app from '../../src/app';
import { resetDatabase } from '../helpers/db';

const request = supertest(app);

describe('Users Endpoints', (): void => {
  beforeEach(async (): Promise<void> => {
    await resetDatabase();
  });

  it('POST /users creates a user and returns a token', async (): Promise<void> => {
    const res = await request.post('/users').send({
      first_name: 'Alice',
      last_name: 'Smith',
      password: 'secret123'
    });

    expect(res.status).toBe(201);
    expect(res.body.token).toBeDefined();
    expect(res.body.user.first_name).toBe('Alice');
  });

  it('POST /users/authenticate authenticates a user', async (): Promise<void> => {
    await request.post('/users').send({
      first_name: 'Bob',
      last_name: 'Jones',
      password: 'secret123'
    });

    const res = await request.post('/users/authenticate').send({
      first_name: 'Bob',
      password: 'secret123'
    });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it('GET /users returns user list when authenticated', async (): Promise<void> => {
    const createRes = await request.post('/users').send({
      first_name: 'Carol',
      last_name: 'Taylor',
      password: 'secret123'
    });

    const token = createRes.body.token;
    const res = await request.get('/users').set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(1);
  });

  it('GET /users/:id returns a user when authenticated', async (): Promise<void> => {
    const createRes = await request.post('/users').send({
      first_name: 'Dora',
      last_name: 'Hill',
      password: 'secret123'
    });

    const token = createRes.body.token;
    const userId = createRes.body.user.id;
    const res = await request.get(`/users/${userId}`).set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(userId);
  });

  it('PUT /users/:id updates a user when authenticated', async (): Promise<void> => {
    const createRes = await request.post('/users').send({
      first_name: 'Eva',
      last_name: 'Wright',
      password: 'secret123'
    });

    const token = createRes.body.token;
    const userId = createRes.body.user.id;

    const res = await request
      .put(`/users/${userId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ first_name: 'Evelyn' });

    expect(res.status).toBe(200);
    expect(res.body.first_name).toBe('Evelyn');
  });

  it('DELETE /users/:id deletes a user when authenticated', async (): Promise<void> => {
    const createRes = await request.post('/users').send({
      first_name: 'Frank',
      last_name: 'Hall',
      password: 'secret123'
    });

    const token = createRes.body.token;
    const userId = createRes.body.user.id;

    const res = await request.delete(`/users/${userId}`).set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(userId);
  });
});
