import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DatabaseService } from './database';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Initialize database connection
  const databaseService = app.get(DatabaseService);
  await databaseService.connect();

  const port = process.env.APP_PORT ?? 3000;
  await app.listen(port);
  console.log(`Application is running on port ${port}`);
}
bootstrap();
