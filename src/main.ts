import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  const origins = process.env.FRONTEND_ORIGIN?.split(',').map(s => s.trim());
  app.enableCors({ origin: origins || true, credentials: true });

  const config = new DocumentBuilder()
    .setTitle('My App API')
    .setDescription('Auth + Applications')
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();
  SwaggerModule.setup('/docs', app, SwaggerModule.createDocument(app, config));

  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);
  console.log(`API http://localhost:${port}  |  Swagger /docs`);
}
bootstrap();
