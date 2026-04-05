import { closeDatabase } from './helpers/db';

afterAll(async (): Promise<void> => {
  await closeDatabase();
});
