/**
 * Tenant validation schemas
 */
import { z } from 'zod';

// Tenant creation schema
export const tenantCreateSchema = z.object({
  name: z.string().min(1).max(255),
});

// Tenant update schema
export const tenantUpdateSchema = z.object({
  name: z.string().min(1).max(255),
});

