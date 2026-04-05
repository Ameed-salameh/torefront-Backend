import { ProductStore } from '../../src/models/product';
import { resetDatabase } from '../helpers/db';

const store = new ProductStore();

describe('Product Model', (): void => {
  beforeEach(async (): Promise<void> => {
    await resetDatabase();
  });

  it('creates a product', async (): Promise<void> => {
    const product = await store.create({
      name: 'Laptop',
      price: 1000,
      category: 'Electronics'
    });

    expect(product.id).toBeDefined();
    expect(product.name).toBe('Laptop');
  });

  it('lists products and gets by id', async (): Promise<void> => {
    const created = await store.create({
      name: 'Keyboard',
      price: 90,
      category: 'Electronics'
    });

    const list = await store.index();
    const single = await store.show(created.id as number);

    expect(list.length).toBe(1);
    expect(single?.id).toBe(created.id);
  });

  it('updates and deletes a product', async (): Promise<void> => {
    const created = await store.create({
      name: 'Mouse',
      price: 35,
      category: 'Accessories'
    });

    const updated = await store.update(created.id as number, { price: 45 });
    expect(Number(updated?.price)).toBe(45);

    const removed = await store.delete(created.id as number);
    expect(removed?.id).toBe(created.id);
  });
});
