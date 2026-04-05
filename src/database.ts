import dotenv from 'dotenv';
import { Pool } from 'pg';

dotenv.config();

const environment = process.env.NODE_ENV || process.env.ENV || 'dev';
const isTest = environment === 'test';

const client = new Pool({
  host: process.env.POSTGRES_HOST || '127.0.0.1',
  database: isTest
    ? process.env.POSTGRES_TEST_DB || 'storefront_test'
    : process.env.POSTGRES_DB || 'storefront_dev',
  user: process.env.POSTGRES_USER || 'postgres',
  password: process.env.POSTGRES_PASSWORD || 'postgres',
  port: Number(process.env.POSTGRES_PORT || 5432)
});

export default client;
