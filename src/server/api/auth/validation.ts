/**
 * Auth validation schemas
 */
import { z } from 'zod';

// Token request validation schema
export const tokenRequestSchema = z.object({
  grant_type: z.enum(['client_credentials', 'authorization_code', 'refresh_token']),
  client_id: z.string().optional(),
  client_secret: z.string().optional(),
  code: z.string().optional(),
  redirect_uri: z.string().url().optional(),
  refresh_token: z.string().optional(),
}).refine((data) => {
  // Validate required fields based on grant_type
  if (data.grant_type === 'client_credentials') {
    return !!data.client_id && !!data.client_secret;
  } else if (data.grant_type === 'authorization_code') {
    return !!data.client_id && !!data.code && !!data.redirect_uri;
  } else if (data.grant_type === 'refresh_token') {
    return !!data.refresh_token;
  }
  return false;
}, {
  message: 'Missing required fields for the specified grant_type',
  path: ['grant_type'],
});

// Login validation schema
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

// Register validation schema
export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
});

