/**
 * Middleware index
 * Export all middleware for easy importing
 */
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { config } from '../config';
import { errorHandler, notFoundHandler } from './error';
import { authenticateJWT, identifyTenant, requireRole, optionalAuthenticateJWT } from './auth';

// Setup common middleware for Express app
export function setupMiddleware(app: express.Application) {
  // Security middleware
  app.use(helmet());
  
  // CORS configuration
  app.use(cors({
    origin: config.cors.origin,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Tenant-Id', 'Idempotency-Key'],
  }));
  
  // Body parsing middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  
  // Compression middleware
  app.use(compression());
  
  // Request logging in development
  if (config.isDevelopment) {
    app.use((req, res, next) => {
      console.log(`${req.method} ${req.path}`);
      next();
    });
  }
}

// Setup error handling middleware
export function setupErrorHandling(app: express.Application) {
  // 404 handler - must be after all routes
  app.use(notFoundHandler);
  
  // Error handler - must be last
  app.use(errorHandler);
}

// Export all middleware
export {
  errorHandler,
  notFoundHandler,
  authenticateJWT,
  identifyTenant,
  requireRole,
  optionalAuthenticateJWT,
};

