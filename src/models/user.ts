import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import client from '../database';
import { User } from '../types/models';

dotenv.config();

const pepper = process.env.BCRYPT_PEPPER as string;
const saltRounds = Number(process.env.BCRYPT_SALT_ROUNDS || 10);

export class UserStore {
  async index(): Promise<User[]> {
    const connection = await client.connect();
    const sql = 'SELECT id, first_name, last_name FROM users ORDER BY id';
    const result = await connection.query(sql);
    connection.release();

    return result.rows;
  }

  async show(id: number): Promise<User | null> {
    const connection = await client.connect();
    const sql = 'SELECT id, first_name, last_name FROM users WHERE id = $1';
    const result = await connection.query(sql, [id]);
    connection.release();

    return result.rows[0] || null;
  }

  async create(user: User): Promise<User> {
    const connection = await client.connect();
    const sql =
      'INSERT INTO users (first_name, last_name, password_digest) VALUES ($1, $2, $3) RETURNING id, first_name, last_name';
    const hash = bcrypt.hashSync(`${user.password}${pepper}`, saltRounds);
    const result = await connection.query(sql, [user.first_name, user.last_name, hash]);
    connection.release();

    return result.rows[0];
  }

  async authenticate(first_name: string, password: string): Promise<User | null> {
    const connection = await client.connect();
    const sql = 'SELECT * FROM users WHERE first_name = $1';
    const result = await connection.query(sql, [first_name]);
    connection.release();

    if (result.rows.length === 0) {
      return null;
    }

    const user = result.rows[0] as User;
    const valid = bcrypt.compareSync(`${password}${pepper}`, user.password_digest as string);

    if (!valid) {
      return null;
    }

    return {
      id: user.id,
      first_name: user.first_name,
      last_name: user.last_name
    };
  }

  async update(id: number, user: Partial<User>): Promise<User | null> {
    const current = await this.show(id);

    if (!current) {
      return null;
    }

    const nextFirst = user.first_name || current.first_name;
    const nextLast = user.last_name || current.last_name;

    const connection = await client.connect();
    const sql =
      'UPDATE users SET first_name = $1, last_name = $2 WHERE id = $3 RETURNING id, first_name, last_name';
    const result = await connection.query(sql, [nextFirst, nextLast, id]);
    connection.release();

    return result.rows[0] || null;
  }

  async delete(id: number): Promise<User | null> {
    const connection = await client.connect();
    const sql = 'DELETE FROM users WHERE id = $1 RETURNING id, first_name, last_name';
    const result = await connection.query(sql, [id]);
    connection.release();

    return result.rows[0] || null;
  }
}
