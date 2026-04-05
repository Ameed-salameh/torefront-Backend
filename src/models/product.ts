import client from '../database';
import { Product } from '../types/models';

export class ProductStore {
  async index(): Promise<Product[]> {
    const connection = await client.connect();
    const sql = 'SELECT id, name, price, category FROM products ORDER BY id';
    const result = await connection.query(sql);
    connection.release();

    return result.rows;
  }

  async show(id: number): Promise<Product | null> {
    const connection = await client.connect();
    const sql = 'SELECT id, name, price, category FROM products WHERE id = $1';
    const result = await connection.query(sql, [id]);
    connection.release();

    return result.rows[0] || null;
  }

  async create(product: Product): Promise<Product> {
    const connection = await client.connect();
    const sql =
      'INSERT INTO products (name, price, category) VALUES ($1, $2, $3) RETURNING id, name, price, category';
    const result = await connection.query(sql, [product.name, product.price, product.category]);
    connection.release();

    return result.rows[0];
  }

  async update(id: number, product: Partial<Product>): Promise<Product | null> {
    const current = await this.show(id);

    if (!current) {
      return null;
    }

    const nextName = product.name || current.name;
    const nextPrice = product.price ?? current.price;
    const nextCategory = product.category || current.category;

    const connection = await client.connect();
    const sql =
      'UPDATE products SET name = $1, price = $2, category = $3 WHERE id = $4 RETURNING id, name, price, category';
    const result = await connection.query(sql, [nextName, nextPrice, nextCategory, id]);
    connection.release();

    return result.rows[0] || null;
  }

  async delete(id: number): Promise<Product | null> {
    const connection = await client.connect();
    const sql = 'DELETE FROM products WHERE id = $1 RETURNING id, name, price, category';
    const result = await connection.query(sql, [id]);
    connection.release();

    return result.rows[0] || null;
  }
}
