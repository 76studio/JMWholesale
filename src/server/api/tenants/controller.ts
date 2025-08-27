/**
 * Tenants controller
 */
import { Request, Response, NextFunction } from 'express';
import { db } from '../../db';
import { tenants, userRoles } from '../../db/schema';
import { eq } from 'drizzle-orm';
import { NotFoundError, ForbiddenError } from '../../middleware/error';
import { tenantCreateSchema, tenantUpdateSchema } from './validation';

// List tenants
export async function listTenants(req: Request, res: Response, next: NextFunction) {
  try {
    // Get tenants the user has access to
    const userTenants = await db.select()
      .from(tenants)
      .innerJoin(userRoles, eq(userRoles.tenantId, tenants.id))
      .where(eq(userRoles.userId, req.user.id));
    
    // Format response
    const data = userTenants.map(({ tenants }) => ({
      id: tenants.id,
      name: tenants.name,
      created_at: tenants.createdAt,
    }));
    
    return res.json({
      data,
      meta: {
        page: 1,
        per_page: data.length,
        total: data.length,
      },
    });
  } catch (error) {
    next(error);
  }
}

// Create tenant
export async function createTenant(req: Request, res: Response, next: NextFunction) {
  try {
    // Validate request body
    const validatedData = tenantCreateSchema.parse(req.body);
    
    // Create tenant
    const [newTenant] = await db.insert(tenants)
      .values({
        name: validatedData.name,
      })
      .returning();
    
    // Add user as admin of the tenant
    await db.insert(userRoles)
      .values({
        userId: req.user.id,
        role: 'admin',
        tenantId: newTenant.id,
      });
    
    // Return created tenant
    return res.status(201).json({
      id: newTenant.id,
      name: newTenant.name,
      created_at: newTenant.createdAt,
    });
  } catch (error) {
    next(error);
  }
}

// Get tenant
export async function getTenant(req: Request, res: Response, next: NextFunction) {
  try {
    const tenantId = req.params.id;
    
    // Check if tenant exists and user has access
    const tenant = await db.select()
      .from(tenants)
      .where(eq(tenants.id, tenantId))
      .limit(1);
    
    if (!tenant.length) {
      throw new NotFoundError('Tenant not found');
    }
    
    // Check if user has access to this tenant
    const userRole = await db.select()
      .from(userRoles)
      .where(eq(userRoles.tenantId, tenantId))
      .where(eq(userRoles.userId, req.user.id))
      .limit(1);
    
    if (!userRole.length) {
      throw new ForbiddenError('You do not have access to this tenant');
    }
    
    // Return tenant
    return res.json({
      id: tenant[0].id,
      name: tenant[0].name,
      created_at: tenant[0].createdAt,
    });
  } catch (error) {
    next(error);
  }
}

// Update tenant
export async function updateTenant(req: Request, res: Response, next: NextFunction) {
  try {
    const tenantId = req.params.id;
    
    // Validate request body
    const validatedData = tenantUpdateSchema.parse(req.body);
    
    // Check if tenant exists and user has access
    const tenant = await db.select()
      .from(tenants)
      .where(eq(tenants.id, tenantId))
      .limit(1);
    
    if (!tenant.length) {
      throw new NotFoundError('Tenant not found');
    }
    
    // Check if user has admin access to this tenant
    const userRole = await db.select()
      .from(userRoles)
      .where(eq(userRoles.tenantId, tenantId))
      .where(eq(userRoles.userId, req.user.id))
      .where(eq(userRoles.role, 'admin'))
      .limit(1);
    
    if (!userRole.length) {
      throw new ForbiddenError('You do not have admin access to this tenant');
    }
    
    // Update tenant
    const [updatedTenant] = await db.update(tenants)
      .set({
        name: validatedData.name,
        updatedAt: new Date(),
      })
      .where(eq(tenants.id, tenantId))
      .returning();
    
    // Return updated tenant
    return res.json({
      id: updatedTenant.id,
      name: updatedTenant.name,
      created_at: updatedTenant.createdAt,
    });
  } catch (error) {
    next(error);
  }
}

// Delete tenant
export async function deleteTenant(req: Request, res: Response, next: NextFunction) {
  try {
    const tenantId = req.params.id;
    
    // Check if tenant exists and user has access
    const tenant = await db.select()
      .from(tenants)
      .where(eq(tenants.id, tenantId))
      .limit(1);
    
    if (!tenant.length) {
      throw new NotFoundError('Tenant not found');
    }
    
    // Check if user has admin access to this tenant
    const userRole = await db.select()
      .from(userRoles)
      .where(eq(userRoles.tenantId, tenantId))
      .where(eq(userRoles.userId, req.user.id))
      .where(eq(userRoles.role, 'admin'))
      .limit(1);
    
    if (!userRole.length) {
      throw new ForbiddenError('You do not have admin access to this tenant');
    }
    
    // Delete tenant
    await db.delete(tenants)
      .where(eq(tenants.id, tenantId));
    
    // Return success
    return res.status(204).end();
  } catch (error) {
    next(error);
  }
}

