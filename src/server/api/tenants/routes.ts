/**
 * Tenants routes
 */
import { Router } from 'express';
import { listTenants, createTenant, getTenant, updateTenant, deleteTenant } from './controller';
import { authenticateJWT, requireRole } from '../../middleware/auth';

const router = Router();

/**
 * @route GET /tenants
 * @desc List tenants
 * @access Private
 */
router.get('/', authenticateJWT, listTenants);

/**
 * @route POST /tenants
 * @desc Create tenant
 * @access Private
 */
router.post('/', authenticateJWT, createTenant);

/**
 * @route GET /tenants/:id
 * @desc Get tenant
 * @access Private
 */
router.get('/:id', authenticateJWT, getTenant);

/**
 * @route PATCH /tenants/:id
 * @desc Update tenant
 * @access Private (admin)
 */
router.patch('/:id', authenticateJWT, updateTenant);

/**
 * @route DELETE /tenants/:id
 * @desc Delete tenant
 * @access Private (admin)
 */
router.delete('/:id', authenticateJWT, deleteTenant);

export default router;

