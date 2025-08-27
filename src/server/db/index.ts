/**
 * Database connection and configuration
 */
import { drizzle } from 'drizzle-orm/neon-serverless';
import { neon } from '@neondatabase/serverless';
import { config } from '../config';

// Create SQL client
const sql = neon(config.db.url);

// Create Drizzle ORM instance
export const db = drizzle(sql);

// Export a function to test the database connection
export async function testConnection() {
  try {
    const result = await sql`SELECT 1 as test`;
    console.log('Database connection successful:', result);
    return true;
  } catch (error) {
    console.error('Database connection failed:', error);
    return false;
  }
}

