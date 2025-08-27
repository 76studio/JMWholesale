/**
 * API routes index
 */
import { Router } from 'express';
import authRoutes from './auth/routes';
import tenantRoutes from './tenants/routes';

const router = Router();

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Mount routes
router.use('/auth', authRoutes);
router.use('/tenants', tenantRoutes);

// Additional routes will be mounted here as they are implemented
// router.use('/employers', employerRoutes);
// router.use('/employees', employeeRoutes);
// router.use('/pay-schedules', payScheduleRoutes);
// router.use('/runs', runRoutes);
// router.use('/rti', rtiRoutes);
// router.use('/pensions', pensionRoutes);
// router.use('/payments', paymentRoutes);
// router.use('/accounting', accountingRoutes);
// router.use('/compliance', complianceRoutes);
// router.use('/imports', importRoutes);
// router.use('/webhooks', webhookRoutes);
// router.use('/documents', documentRoutes);
// router.use('/audit', auditRoutes);

export default router;

