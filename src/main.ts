import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);

      const allowed = [
        'http://localhost:3000',
        'http://localhost:5173',
        'http://192.168.29.95:5173',
        'http://192.168.29.98:5173',
        'http://192.168.29.170:3000',
        'http://192.168.29.168:3000',
        'http://192.168.29.170:5173',
        'http://10.252.222.140:3000'
      ];

      if (allowed.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS blocked: ${origin}`));
      }
    },
    credentials: true,
  });

  const config = new DocumentBuilder()
    .setTitle('Loyalty Managment System API')
    //.addServer('http://192.168.29.168:3000')
    .build();

  const doucumentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, doucumentFactory);

  app.useGlobalInterceptors(new ClassSerializerInterceptor(new Reflector()));

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
}
bootstrap();
