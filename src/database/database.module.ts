import { Module } from '@nestjs/common';
import { DatabaseService } from './database.service';
import { getDatabaseConfig } from './config/database.config';

@Module({
  providers: [
    {
      provide: 'DATABASE_CONFIG',
      useValue: getDatabaseConfig(),
    },
    DatabaseService,
  ],
  exports: [DatabaseService, 'DATABASE_CONFIG'],
})
export class DatabaseModule {}
