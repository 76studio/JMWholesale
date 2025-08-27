/**
 * Auth controller
 */
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../../config';
import { db } from '../../db';
import { users, userRoles, tenants } from '../../db/schema';
import { eq } from 'drizzle-orm';
import { BadRequestError, UnauthorizedError } from '../../middleware/error';
import { tokenRequestSchema } from './validation';

// Get access token
export async function getToken(req: Request, res: Response, next: NextFunction) {
  try {
    // Validate request body
    const validatedData = tokenRequestSchema.parse(req.body);
    
    // Handle different grant types
    switch (validatedData.grant_type) {
      case 'client_credentials':
        return handleClientCredentials(validatedData, res);
      case 'authorization_code':
        return handleAuthorizationCode(validatedData, res);
      case 'refresh_token':
        return handleRefreshToken(validatedData, res);
      default:
        throw new BadRequestError('Unsupported grant type');
    }
  } catch (error) {
    next(error);
  }
}

// Handle client_credentials grant type
async function handleClientCredentials(data: any, res: Response) {
  // In a real implementation, validate client credentials against database
  // For now, we'll use dummy values for demonstration
  if (data.client_id !== 'test_client' || data.client_secret !== 'test_secret') {
    throw new UnauthorizedError('Invalid client credentials');
  }
  
  // Generate token
  const token = generateToken({
    client_id: data.client_id,
    roles: ['api'],
  });
  
  // Return token response
  return res.json({
    access_token: token,
    token_type: 'Bearer',
    expires_in: 86400, // 24 hours
    scope: 'api',
  });
}

// Handle authorization_code grant type
async function handleAuthorizationCode(data: any, res: Response) {
  // In a real implementation, validate authorization code
  // For now, we'll return an error as this is typically handled by an OAuth server
  throw new BadRequestError('Authorization code flow not implemented');
}

// Handle refresh_token grant type
async function handleRefreshToken(data: any, res: Response) {
  // In a real implementation, validate refresh token
  // For now, we'll return an error
  throw new BadRequestError('Refresh token flow not implemented');
}

// Get current user
export async function getCurrentUser(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      throw new UnauthorizedError('Not authenticated');
    }
    
    // In a real implementation, fetch user from database
    // For now, return the user from the JWT
    const userTenants = await db.select()
      .from(tenants)
      .innerJoin(userRoles, eq(userRoles.tenantId, tenants.id))
      .where(eq(userRoles.userId, req.user.id));
    
    return res.json({
      id: req.user.id,
      email: req.user.email,
      name: req.user.name,
      roles: req.user.roles,
      tenants: userTenants.map(({ tenants }) => ({
        id: tenants.id,
        name: tenants.name,
        created_at: tenants.createdAt,
      })),
    });
  } catch (error) {
    next(error);
  }
}

// Generate JWT token
function generateToken(payload: any): string {
  return jwt.sign(payload, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn,
  });
}

