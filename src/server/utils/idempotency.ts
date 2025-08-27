/**
 * Idempotency key handling
 * 
 * This utility provides middleware and functions for handling idempotent requests
 * using the Idempotency-Key header as specified in the OpenAPI spec.
 */
import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4, validate as isUuid } from 'uuid';
import { BadRequestError } from '../middleware/error';

// In-memory cache for idempotent requests (would use Redis in production)
const idempotencyCache = new Map<string, {
  response: any;
  status: number;
  timestamp: number;
}>();

// Cache expiration time (24 hours)
const CACHE_EXPIRATION = 24 * 60 * 60 * 1000;

// Clean expired cache entries
function cleanExpiredCache() {
  const now = Date.now();
  for (const [key, value] of idempotencyCache.entries()) {
    if (now - value.timestamp > CACHE_EXPIRATION) {
      idempotencyCache.delete(key);
    }
  }
}

// Schedule cache cleanup every hour
setInterval(cleanExpiredCache, 60 * 60 * 1000);

// Middleware to handle idempotent requests
export function idempotencyMiddleware(req: Request, res: Response, next: NextFunction) {
  // Only apply to POST, PUT, PATCH methods
  if (!['POST', 'PUT', 'PATCH'].includes(req.method)) {
    return next();
  }
  
  // Get idempotency key from header
  const idempotencyKey = req.header('Idempotency-Key');
  
  // If no key provided, continue without idempotency
  if (!idempotencyKey) {
    return next();
  }
  
  // Validate UUID format
  if (!isUuid(idempotencyKey)) {
    return next(new BadRequestError('Invalid Idempotency-Key format. Must be a valid UUID v4.'));
  }
  
  // Check if we have a cached response
  const cachedResponse = idempotencyCache.get(idempotencyKey);
  if (cachedResponse) {
    // Return the cached response
    return res.status(cachedResponse.status).json(cachedResponse.response);
  }
  
  // Store the original send method
  const originalSend = res.send;
  
  // Override the send method to cache the response
  res.send = function(body) {
    // Cache the response
    idempotencyCache.set(idempotencyKey, {
      response: body,
      status: res.statusCode,
      timestamp: Date.now(),
    });
    
    // Call the original send method
    return originalSend.call(this, body);
  };
  
  next();
}

// Generate a new idempotency key
export function generateIdempotencyKey(): string {
  return uuidv4();
}

