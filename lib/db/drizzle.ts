/**
 * Database Connection - Drizzle ORM
 *
 * PostgreSQL connection for Pusat Sembako Situbondo
 */

import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

/**
 * Database connection string from environment variables
 */
const connectionString = process.env.DATABASE_URL;

/**
 * Create drizzle instance with schema
 * Returns a mock instance if DATABASE_URL is not available (for build)
 */
let dbInstance: ReturnType<typeof drizzle> | null = null;
let client: postgres.Sql | null = null;

if (connectionString) {
  /**
   * Create postgres client with connection pooling
   */
  client = postgres(connectionString, {
    max: 1,
    idle_timeout: 20,
    connect_timeout: 10,
  });

  /**
   * Drizzle ORM instance with schema
   */
  dbInstance = drizzle(client, { schema });
}

export const db = dbInstance!;

/**
 * Export schema for use in queries
 */
export * from './schema';

/**
 * Export database instance for direct queries
 */
export { schema };

/**
 * Helper function to close database connection
 * Useful for testing or when shutting down the server
 */
export async function closeConnection() {
  if (client) {
    await client.end();
  }
}

/**
 * Helper function to test database connection
 */
export async function testConnection() {
  if (!client) {
    throw new Error('Database client not initialized');
  }
  try {
    const result = await client`SELECT NOW() as current_time`;
    return result;
  } catch (error) {
    console.error('Database connection test failed:', error);
    throw error;
  }
}
