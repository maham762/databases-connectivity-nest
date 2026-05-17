# Database Setup Guide

This guide will help you quickly set up database connectivity for your application.

## Quick Start

### 1. Copy Environment Variables
```bash
cp .env.example .env
```

### 2. Choose Your Database

Edit `.env` and set `DATABASE_TYPE`:

#### Option A: MongoDB
```env
DATABASE_TYPE=mongodb
MONGODB_URI=mongodb://localhost:27017
MONGODB_DATABASE=app_db
```

Start MongoDB (if using Docker):
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

#### Option B: PostgreSQL
```env
DATABASE_TYPE=postgres
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=password
POSTGRES_DATABASE=app_db
```

Start PostgreSQL (if using Docker):
```bash
docker run -d -p 5432:5432 \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=app_db \
  --name postgres postgres:latest
```

### 3. Install Dependencies

For full integration, install the database drivers:

**For MongoDB:**
```bash
npm install @nestjs/mongoose mongoose
```

**For PostgreSQL:**
```bash
npm install @nestjs/typeorm typeorm pg
```

### 4. Run the Application
```bash
npm run start:dev
```

You should see a message indicating which database is connected:
- MongoDB: `Connecting to MongoDB: mongodb://localhost:27017/app_db`
- PostgreSQL: `Connecting to PostgreSQL: localhost:5432/app_db`

## File Structure

```
src/
├── database/                    # Database connectivity module
│   ├── config/
│   │   └── database.config.ts  # Configuration from environment
│   ├── database.types.ts        # TypeScript types and interfaces
│   ├── database.module.ts       # NestJS module
│   ├── database.service.ts      # Connection and query service
│   ├── index.ts                 # Public exports
│   └── README.md                # Detailed documentation
├── app.module.ts                # Updated with DatabaseModule
└── main.ts                       # Updated with database initialization
```

## Configuration Details

### DatabaseService Methods

- `connect()` - Initialize database connection (called in main.ts)
- `disconnect()` - Close database connection
- `getConnection()` - Get the connection object
- `getConfig()` - Get the current database configuration

## Switching Databases

To switch databases, simply change `DATABASE_TYPE` in `.env`:

```bash
# Current: MongoDB
DATABASE_TYPE=mongodb

# Switch to: PostgreSQL
DATABASE_TYPE=postgres
```

Restart your application and it will connect to the selected database.

## Troubleshooting

### Connection Failed
- Ensure your database server is running
- Check that connection details (host, port, credentials) are correct
- Check logs in your application console

### Environment Variables Not Loading
- Ensure `.env` file exists in the project root
- Install dotenv package if needed: `npm install dotenv`
- Restart the development server

## Next Steps

1. See [src/database/README.md](./src/database/README.md) for detailed integration guide
2. Update `database.service.ts` with actual database drivers
3. Create data models/schemas specific to your database
4. Implement repository patterns for data access

## Support

For more information about the database module, see `src/database/README.md`
