/**
 * Server configuration
 * Environment variables and application settings
 */

// Environment configuration
const NODE_ENV = process.env.NODE_ENV || 'development';
const PORT = parseInt(process.env.PORT || '3000', 10);

// Database configuration
const DB_URL = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/payroll';

// JWT configuration
const JWT_SECRET = process.env.JWT_SECRET || 'development-secret-key-change-in-production';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1d';

// CORS configuration
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

// API configuration
const API_PREFIX = '/v1';

// Export configuration
export const config = {
  env: NODE_ENV,
  isProduction: NODE_ENV === 'production',
  isDevelopment: NODE_ENV === 'development',
  port: PORT,
  db: {
    url: DB_URL,
  },
  jwt: {
    secret: JWT_SECRET,
    expiresIn: JWT_EXPIRES_IN,
  },
  cors: {
    origin: CORS_ORIGIN,
  },
  api: {
    prefix: API_PREFIX,
  },
};

