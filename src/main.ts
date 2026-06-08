import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/all-exceptions.filter';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new AllExceptionsFilter());
  
  //Swagger

  const config= new DocumentBuilder()
  .setTitle('HeavyRent API')
  .setDescription('API para gestión de alquiler de maquinaria pesada')
  .setVersion('1.0')
  .addBearerAuth()
  .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  
  await app.listen(process.env.PORT ?? 3000);
  console.log(`Servidor corriendo en puerto: http://localhost:${process.env.PORT ?? 3000}`);
}
bootstrap();
