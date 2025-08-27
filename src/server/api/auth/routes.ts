/**
 * Auth routes
 */
import { Router } from 'express';
import { getToken, getCurrentUser } from './controller';
import { authenticateJWT } from '../../middleware/auth';

const router = Router();

/**
 * @route POST /auth/token
 * @desc Get access token
 * @access Public
 */
router.post('/token', getToken);

/**
 * @route GET /me
 * @desc Get current user
 * @access Private
 */
router.get('/me', authenticateJWT, getCurrentUser);

export default router;

