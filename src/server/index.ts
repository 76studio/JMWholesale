/**
 * Main server entry point
 */
import express from 'express';
import { config } from './config';
import { setupMiddleware, setupErrorHandling } from './middleware';
import { testConnection } from './db';
import apiRoutes from './api';

// Create Express app
const app = express();

// Setup middleware
setupMiddleware(app);

// Mount API routes
app.use(config.api.prefix, apiRoutes);

// Setup error handling (must be after routes)
setupErrorHandling(app);

// Start server
async function startServer() {
  try {
    // Test database connection
    const dbConnected = await testConnection();
    if (!dbConnected) {
      console.error('Failed to connect to database. Exiting...');
      process.exit(1);
    }

    // Start listening
    app.listen(config.port, () => {
      console.log(`Server running in ${config.env} mode on port ${config.port}`);
      console.log(`API available at http://localhost:${config.port}${config.api.prefix}`);
    });
  } catch (error) {
    console.error('Error starting server:', error);
    process.exit(1);
  }
}

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Promise Rejection:', err);
  // Don't exit in development to allow for debugging
  if (config.isProduction) {
    process.exit(1);
  }
});

// Start server if this file is run directly
if (import.meta.url === `file://${process.argv[1]}`) {
  startServer();
}

export default app;

