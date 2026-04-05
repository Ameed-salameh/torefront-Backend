import { UserStore } from '../../src/models/user';
import { resetDatabase } from '../helpers/db';

const store = new UserStore();

describe('User Model', (): void => {
  beforeEach(async (): Promise<void> => {
    await resetDatabase();
  });

  it('creates a user', async (): Promise<void> => {
    const user = await store.create({
      first_name: 'Jane',
      last_name: 'Doe',
      password: 'password123'
    });

    expect(user.id).toBeDefined();
    expect(user.first_name).toBe('Jane');
  });

  it('authenticates a user', async (): Promise<void> => {
    await store.create({
      first_name: 'Auth',
      last_name: 'User',
      password: 'myPassword'
    });

    const authUser = await store.authenticate('Auth', 'myPassword');
    expect(authUser).not.toBeNull();
  });

  it('updates and deletes a user', async (): Promise<void> => {
    const created = await store.create({
      first_name: 'Old',
      last_name: 'Name',
      password: 'pass'
    });

    const updated = await store.update(created.id as number, { first_name: 'New' });
    expect(updated?.first_name).toBe('New');

    const removed = await store.delete(created.id as number);
    expect(removed?.id).toBe(created.id);
  });
});
