import { DatabaseType, DatabaseConfig, MongoDBConfig, PostgresConfig } from '../database.types';

export const getDatabaseConfig = (): DatabaseConfig => {
  const databaseType = (process.env.DATABASE_TYPE || 'mongodb') as DatabaseType;

  const config: DatabaseConfig = {
    type: databaseType,
  };

  if (databaseType === DatabaseType.MONGODB) {
    config.mongodb = {
      uri: process.env.MONGODB_URI || 'mongodb://localhost:27017',
      database: process.env.MONGODB_DATABASE || 'app_db',
    };
  } else if (databaseType === DatabaseType.POSTGRES) {
    config.postgres = {
      host: process.env.POSTGRES_HOST || 'localhost',
      port: parseInt(process.env.POSTGRES_PORT || '5432', 10),
      user: process.env.POSTGRES_USER || 'postgres',
      password: process.env.POSTGRES_PASSWORD || 'password',
      database: process.env.POSTGRES_DATABASE || 'app_db',
    };
  }

  return config;
};
