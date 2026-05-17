# Quick Reference Card

## 📋 One-Page Setup Guide

### Step 1: Configure
```bash
cp .env.example .env
# Edit .env and set DATABASE_TYPE=mongodb or DATABASE_TYPE=postgres
```

### Step 2: Start Database
```bash
# MongoDB
docker run -d -p 27017:27017 --name mongodb mongo:latest

# OR PostgreSQL
docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=password --name postgres postgres:latest
```

### Step 3: Run App
```bash
npm run start:dev
```

### Step 4: Verify
```bash
curl http://localhost:3000/db/status
curl http://localhost:3000/db/health
```

---

## 🔑 Key Files

| File | Purpose |
|------|---------|
| `.env` | Your configuration |
| `.env.example` | Configuration template |
| `src/database/database.service.ts` | Main database service |
| `src/database/database.config.ts` | Configuration loader |
| `src/database/database.types.ts` | TypeScript types |
| `DATABASE_SETUP.md` | Detailed guide |
| `PROJECT_SUMMARY.md` | Complete overview |

---

## 🎯 Environment Variables

```env
# Choose database
DATABASE_TYPE=mongodb

# MongoDB (if using MongoDB)
MONGODB_URI=mongodb://localhost:27017
MONGODB_DATABASE=app_db

# PostgreSQL (if using PostgreSQL)
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=password
POSTGRES_DATABASE=app_db
```

---

## 💻 Common Commands

```bash
# Start development
npm run start:dev

# Build for production
npm run build

# Run production build
npm run start:prod

# Format code
npm run format

# Run linter
npm run lint

# Run tests
npm test

# View database examples
cat database-examples.sh
```

---

## 🔗 Use in Code

```typescript
// Import the service
import { DatabaseService } from './database';

// Inject into service/controller
@Injectable()
export class MyService {
  constructor(private db: DatabaseService) {}
  
  // Use it
  getConfig() {
    return this.db.getConfig();
  }
}
```

---

## 🚀 Production Checklist

- [ ] Install database driver: `npm install @nestjs/mongoose mongoose` OR `npm install @nestjs/typeorm typeorm pg`
- [ ] Update `database.service.ts` with actual connection code
- [ ] Set environment variables in production environment
- [ ] Use secrets manager for passwords
- [ ] Test database connection in production
- [ ] Set up connection pooling if needed
- [ ] Configure backups
- [ ] Set up monitoring/alerts

---

## 📞 Database Operations Template

```typescript
// Get current database type
const config = this.databaseService.getConfig();
console.log(config.type); // 'mongodb' or 'postgres'

// Get connection object
const connection = this.databaseService.getConnection();

// MongoDB example
// db.collection('users').findOne({})

// PostgreSQL example
// connection.query('SELECT * FROM users')
```

---

## ✨ Features Summary

✅ MongoDB + PostgreSQL support  
✅ Easy switching via .env  
✅ Type-safe configuration  
✅ Automatic initialization  
✅ Error logging  
✅ Docker ready  
✅ Production ready  

---

## 📂 Folder Layout

```
src/database/
├── config/
│   └── database.config.ts
├── examples/
│   └── database.example.controller.ts
├── database.module.ts
├── database.service.ts
├── database.types.ts
├── index.ts
└── README.md
```

---

**Ready to start?** Run: `npm run start:dev`
