import { OrderStore } from '../../src/models/order';
import { ProductStore } from '../../src/models/product';
import { UserStore } from '../../src/models/user';
import { resetDatabase } from '../helpers/db';

const orderStore = new OrderStore();
const userStore = new UserStore();
const productStore = new ProductStore();

describe('Order Model', (): void => {
  beforeEach(async (): Promise<void> => {
    await resetDatabase();
  });

  it('creates and shows an order', async (): Promise<void> => {
    const user = await userStore.create({
      first_name: 'Order',
      last_name: 'Owner',
      password: 'password'
    });

    const order = await orderStore.create({ user_id: user.id as number, status: 'active' });
    const shown = await orderStore.show(order.id as number);

    expect(shown?.id).toBe(order.id);
  });

  it('returns current orders for a user', async (): Promise<void> => {
    const user = await userStore.create({
      first_name: 'Current',
      last_name: 'Orders',
      password: 'password'
    });

    await orderStore.create({ user_id: user.id as number, status: 'active' });
    await orderStore.create({ user_id: user.id as number, status: 'complete' });

    const current = await orderStore.currentByUser(user.id as number);
    expect(current.length).toBe(1);
    expect(current[0].status).toBe('active');
  });

  it('adds product and updates/deletes order', async (): Promise<void> => {
    const user = await userStore.create({
      first_name: 'Cart',
      last_name: 'User',
      password: 'password'
    });

    const product = await productStore.create({
      name: 'Desk',
      price: 200,
      category: 'Furniture'
    });

    const order = await orderStore.create({ user_id: user.id as number, status: 'active' });

    const added = await orderStore.addProduct({
      order_id: order.id as number,
      product_id: product.id as number,
      quantity: 3
    });

    expect(added.quantity).toBe(3);

    const updated = await orderStore.updateStatus(order.id as number, 'complete');
    expect(updated?.status).toBe('complete');

    const removed = await orderStore.delete(order.id as number);
    expect(removed?.id).toBe(order.id);
  });
});
