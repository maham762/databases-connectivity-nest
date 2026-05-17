# Database Connectivity Module

This module provides a flexible database connectivity solution that supports both MongoDB and PostgreSQL. You can easily switch between databases using environment variables.

## Structure

```
src/database/
├── config/
│   └── database.config.ts       # Configuration loader
├── database.types.ts             # TypeScript interfaces and enums
├── database.module.ts            # NestJS module
├── database.service.ts           # Database service implementation
└── index.ts                      # Module exports
```

## Environment Variables

Configure your database in the `.env` file:

### Database Selection
```env
DATABASE_TYPE=mongodb    # Options: mongodb, postgres
```

### MongoDB Configuration
```env
MONGODB_URI=mongodb://localhost:27017
MONGODB_DATABASE=app_db
```

### PostgreSQL Configuration
```env
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=password
POSTGRES_DATABASE=app_db
```

## Usage

### In Your Application

The `DatabaseModule` is already imported in `AppModule` and the `DatabaseService` is initialized in `main.ts`.

### Using DatabaseService in Other Services

```typescript
import { Injectable } from '@nestjs/common';
import { DatabaseService, DatabaseConfig } from './database';

@Injectable()
export class MyService {
  constructor(private readonly databaseService: DatabaseService) {}

  async doSomething() {
    const config = this.databaseService.getConfig();
    console.log(`Connected to ${config.type} database`);
    
    const connection = this.databaseService.getConnection();
    // Use connection for queries
  }
}
```

### Injecting Database Config

```typescript
import { Inject, Injectable } from '@nestjs/common';
import { DatabaseConfig } from './database';

@Injectable()
export class MyService {
  constructor(
    @Inject('DATABASE_CONFIG') private config: DatabaseConfig
  ) {}
}
```

## Switching Between Databases

Simply change the `DATABASE_TYPE` environment variable:

```bash
# Use MongoDB
DATABASE_TYPE=mongodb

# Or use PostgreSQL
DATABASE_TYPE=postgres
```

## Next Steps for Production

To fully integrate MongoDB or PostgreSQL, you'll need to:

### For MongoDB:
```bash
npm install @nestjs/mongoose mongoose
```

Then update `database.service.ts` to use the mongoose driver.

### For PostgreSQL:
```bash
npm install @nestjs/typeorm typeorm pg
# OR
npm install pg
```

Then update `database.service.ts` to use TypeORM or the native pg driver.

## Connection Initialization

The database connection is automatically initialized in `src/main.ts` when the application starts. Connection errors will be logged to the console.

## Disconnection

When the application shuts down, the database connection will be automatically closed through NestJS lifecycle hooks (if implemented).
