export enum DatabaseType {
  MONGODB = 'mongodb',
  POSTGRES = 'postgres',
}

export interface MongoDBConfig {
  uri: string;
  database: string;
}

export interface PostgresConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
}

export interface DatabaseConfig {
  type: DatabaseType;
  mongodb?: MongoDBConfig;
  postgres?: PostgresConfig;
}
