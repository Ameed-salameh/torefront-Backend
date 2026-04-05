import client from '../database';
import { Order, OrderProduct } from '../types/models';

export class OrderStore {
  async create(order: Order): Promise<Order> {
    const connection = await client.connect();
    const sql = 'INSERT INTO orders (user_id, status) VALUES ($1, $2) RETURNING id, user_id, status';
    const result = await connection.query(sql, [order.user_id, order.status]);
    connection.release();

    return result.rows[0];
  }

  async show(id: number): Promise<Order | null> {
    const connection = await client.connect();
    const sql = 'SELECT id, user_id, status FROM orders WHERE id = $1';
    const result = await connection.query(sql, [id]);
    connection.release();

    return result.rows[0] || null;
  }

  async currentByUser(userId: number): Promise<Order[]> {
    const connection = await client.connect();
    const sql = 'SELECT id, user_id, status FROM orders WHERE user_id = $1 AND status = $2';
    const result = await connection.query(sql, [userId, 'active']);
    connection.release();

    return result.rows;
  }

  async updateStatus(id: number, status: 'active' | 'complete'): Promise<Order | null> {
    const connection = await client.connect();
    const sql = 'UPDATE orders SET status = $1 WHERE id = $2 RETURNING id, user_id, status';
    const result = await connection.query(sql, [status, id]);
    connection.release();

    return result.rows[0] || null;
  }

  async addProduct(entry: OrderProduct): Promise<OrderProduct> {
    const connection = await client.connect();
    const checkOrderSql = 'SELECT status FROM orders WHERE id = $1';
    const checkOrderResult = await connection.query(checkOrderSql, [entry.order_id]);

    if (checkOrderResult.rows.length === 0) {
      connection.release();
      throw new Error('Order not found');
    }

    if (checkOrderResult.rows[0].status !== 'active') {
      connection.release();
      throw new Error('Cannot add products to a completed order');
    }

    const sql =
      'INSERT INTO order_products (order_id, product_id, quantity) VALUES ($1, $2, $3) RETURNING id, order_id, product_id, quantity';
    const result = await connection.query(sql, [entry.order_id, entry.product_id, entry.quantity]);
    connection.release();

    return result.rows[0];
  }

  async delete(id: number): Promise<Order | null> {
    const connection = await client.connect();
    const sql = 'DELETE FROM orders WHERE id = $1 RETURNING id, user_id, status';
    const result = await connection.query(sql, [id]);
    connection.release();

    return result.rows[0] || null;
  }
}
