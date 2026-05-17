import { Controller, Get, Logger } from '@nestjs/common';
import { DatabaseService } from '../database.service';

/**
 * Example controller showing how to use the DatabaseService
 * This demonstrates how to inject and use the database connectivity
 */
@Controller('db')
export class DatabaseExampleController {
  private readonly logger = new Logger(DatabaseExampleController.name);

  constructor(private readonly databaseService: DatabaseService) {}

  @Get('status')
  getDatabaseStatus() {
    const config = this.databaseService.getConfig();
    
    return {
      message: 'Database service initialized',
      databaseType: config.type,
      mongoConfig: config.type === 'mongodb' ? config.mongodb : null,
      postgresConfig: config.type === 'postgres' ? {
        host: config.postgres?.host,
        port: config.postgres?.port,
        database: config.postgres?.database,
        // Don't expose password
      } : null,
    };
  }

  @Get('health')
  async checkDatabaseHealth() {
    try {
      // In a real application, you would test the actual connection here
      // For example:
      // - MongoDB: db.collection.findOne()
      // - PostgreSQL: connection.query('SELECT 1')
      
      return {
        status: 'healthy',
        message: 'Database connection initialized successfully',
      };
    } catch (error) {
      this.logger.error('Database health check failed:', error);
      return {
        status: 'unhealthy',
        message: error.message,
      };
    }
  }
}
