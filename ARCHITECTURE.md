# Database Connectivity Architecture

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                     NestJS Application                              │
│                                                                     │
│  ┌────────────────────────────────────────────────────────────┐   │
│  │                    App Module                              │   │
│  │  ┌──────────────────────────────────────────────────────┐ │   │
│  │  │ imports: [DatabaseModule, ...]                       │ │   │
│  │  │ controllers: [AppController, DatabaseExampleCtl]     │ │   │
│  │  │ providers: [AppService]                              │ │   │
│  │  └──────────────────────────────────────────────────────┘ │   │
│  └────────────────────────────────────────────────────────────┘   │
│         ▲                                                          │
│         │ imports                                                  │
│  ┌──────┴──────────────────────────────────────────────────┐     │
│  │            Database Module                              │      │
│  │                                                          │      │
│  │  ┌─────────────────────────────────────────────────┐   │      │
│  │  │ Providers:                                      │   │      │
│  │  │  • DatabaseService                             │   │      │
│  │  │  • DATABASE_CONFIG (from getDatabaseConfig)    │   │      │
│  │  └─────────────────────────────────────────────────┘   │      │
│  │                                                          │      │
│  │  ┌──────────────┬──────────────┬──────────────────┐   │      │
│  │  │ getDatabaseConfig()                             │   │      │
│  │  │ (reads .env file)                              │   │      │
│  │  └──────────────┬──────────────┬──────────────────┘   │      │
│  └─────────────────┼──────────────┼────────────────────┘   │      │
│                    │              │                        │      │
└────────────────────┼──────────────┼────────────────────────┘      │
                     │              │                               │
         ┌───────────▼─────┬────────▼──────────┐                   │
         │                 │                   │                   │
         │        .env File│                   │                   │
         │                 │                   │                   │
    DATABASE_TYPE           │          ┌────────▼─────┐             │
    MONGODB_*               │          │  DatabaseService          │
    POSTGRES_*              │          │    connects               │
                            │          │    to one of:             │
                            │          └────────┬─────┘             │
                            │                   │                   │
                ┌───────────┴───────┬───────────┴──────┐            │
                │                   │                  │            │
         ┌──────▼──────┐      ┌─────▼──────┐    ┌────▼────┐       │
         │   MongoDB   │      │ PostgreSQL │    │  Other  │       │
         │             │      │            │    │         │       │
         │ Port 27017  │      │ Port 5432  │    │ Planned │       │
         └─────────────┘      └────────────┘    └─────────┘       │
```

## Component Interaction Flow

```
┌──────────────────────────────────────────────────────────────────┐
│ 1. Application Startup (main.ts)                                 │
└──────────────┬───────────────────────────────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────────────────────────────┐
│ 2. NestFactory.create(AppModule)                                 │
└──────────────┬───────────────────────────────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────────────────────────────┐
│ 3. DatabaseModule Initialization                                 │
│    • Loads .env variables using process.env                      │
│    • Creates DATABASE_CONFIG provider                            │
│    • Creates DatabaseService instance                           │
└──────────────┬───────────────────────────────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────────────────────────────┐
│ 4. Get DatabaseService from Container                            │
│    await app.get(DatabaseService)                               │
└──────────────┬───────────────────────────────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────────────────────────────┐
│ 5. Call databaseService.connect()                                │
│    • Reads this.config.type from DATABASE_CONFIG                │
│    • Calls connectMongoDB() or connectPostgres()               │
│    • Logs connection status                                      │
└──────────────┬───────────────────────────────────────────────────┘
               │
               ▼
┌──────────────────────────────────────────────────────────────────┐
│ 6. App Listen on PORT                                            │
│    Application ready to handle requests                          │
└──────────────────────────────────────────────────────────────────┘
```

## Data Flow During Request

```
HTTP Request
    │
    ▼
┌─────────────────────────┐
│  Controller/Service     │
│  Receives @Inject or    │
│  constructor injection  │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  DatabaseService        │
│  • getConfig()         │
│  • getConnection()      │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  MongoDB or PostgreSQL  │
│  Execute Query          │
└────────┬────────────────┘
         │
         ▼
   Response
```

## File Organization

```
Project Root
│
├── .env                    ← Environment variables (local, not committed)
├── .env.example            ← Template (committed)
├── .gitignore              ← Already includes .env
│
├── src/
│   ├── main.ts             ← Database initialization
│   ├── app.module.ts       ← Imports DatabaseModule
│   │
│   └── database/           ← DATABASE MODULE
│       ├── config/
│       │   └── database.config.ts     ← Load config from .env
│       │
│       ├── examples/
│       │   └── database.example.controller.ts  ← Usage example
│       │
│       ├── database.module.ts         ← NestJS Module definition
│       ├── database.service.ts        ← Connection logic
│       ├── database.types.ts          ← TypeScript interfaces
│       ├── index.ts                   ← Public exports
│       └── README.md                  ← Module documentation
│
├── test/
│
├── Documentation/
│   ├── DATABASE_SETUP.md      ← Setup guide with Docker
│   ├── SETUP_COMPLETE.md      ← Features overview
│   ├── PROJECT_SUMMARY.md     ← Complete reference
│   ├── QUICK_REFERENCE.md     ← One-page guide
│   ├── database-examples.sh   ← Command examples
│   └── ARCHITECTURE.md        ← This file
│
└── Configuration/
    ├── package.json
    ├── tsconfig.json
    ├── nest-cli.json
    └── eslint.config.mjs
```

## Configuration Flow

```
┌─────────────────────────────────────┐
│ .env File (Environment Variables)   │
│                                     │
│ DATABASE_TYPE=mongodb               │
│ MONGODB_URI=mongodb://...           │
│ MONGODB_DATABASE=app_db             │
│                                     │
│ POSTGRES_HOST=localhost             │
│ POSTGRES_PORT=5432                  │
│ POSTGRES_USER=postgres              │
│ POSTGRES_PASSWORD=***               │
│ POSTGRES_DATABASE=app_db            │
└────────────────┬────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────┐
│ process.env (Node.js)               │
│ (Automatically loaded by NestJS)     │
└────────────────┬────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────┐
│ getDatabaseConfig()                 │
│ (src/database/config/)              │
│                                     │
│ Reads process.env variables         │
│ Validates types                     │
│ Returns DatabaseConfig object       │
└────────────────┬────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────┐
│ DATABASE_CONFIG Provider            │
│ (DatabaseModule)                    │
│                                     │
│ Provides config to services         │
└────────────────┬────────────────────┘
                 │
                 ▼
┌─────────────────────────────────────┐
│ DatabaseService                     │
│ Reads config                        │
│ Connects to appropriate database    │
└─────────────────────────────────────┘
```

## Database Selection Logic

```
DATABASE_TYPE from .env
    │
    ▼
Is it 'mongodb'?  ──────────────────┐
    │                                │
    │ YES                            │ NO
    │                                │
    ▼                                ▼
connectMongoDB()            Is it 'postgres'?
    │                                │
    │                                │ YES
    ├─ Log connection URL            │
    │                                ▼
    │                        connectPostgres()
    │                                │
    │                                ├─ Log connection URL
    │                                │
    ├────────────┬──────────────────┤
    │            │                  │
    ▼            ▼                  ▼
  Ready!    Ready!              Ready!
```

## Deployment Scenarios

### Development
```
Local Machine
  │
  ├─ .env (configured for localhost)
  ├─ Local MongoDB (docker)
  └─ Local PostgreSQL (docker)
```

### Production
```
Production Server
  │
  ├─ Environment Variables (from hosting platform)
  │  └─ DATABASE_TYPE, credentials, etc.
  │
  ├─ Cloud Database (MongoDB Atlas, AWS RDS, etc.)
  └─ Application Container (Docker, AWS ECS, etc.)
```

### Switching Databases
```
Step 1: Update .env
  DATABASE_TYPE=mongodb  →  DATABASE_TYPE=postgres

Step 2: Restart Application
  npm run start:dev

Step 3: Automatic Reconfiguration
  DatabaseService detects new DATABASE_TYPE
  Connects to PostgreSQL instead of MongoDB
```

---

**This architecture provides:**
- ✅ Clean separation of concerns
- ✅ Environment-based configuration
- ✅ Easy database switching
- ✅ Type-safe implementation
- ✅ Production-ready structure
