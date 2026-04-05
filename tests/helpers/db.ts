import client from '../../src/database';

export const resetDatabase = async (): Promise<void> => {
  const connection = await client.connect();
  await connection.query('TRUNCATE TABLE order_products, orders, products, users RESTART IDENTITY CASCADE');
  connection.release();
};

export const closeDatabase = async (): Promise<void> => {
  await client.end();
};
