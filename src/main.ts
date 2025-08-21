// Importa a função NestFactory do NestJS.
// Ela é responsável por inicializar a aplicação.
import { NestFactory } from '@nestjs/core';

// Importa o módulo principal da aplicação, o AppModule.
// Esse módulo é o ponto central que junta os controladores e serviços.
import { AppModule } from './app.module';

// Define uma função assíncrona chamada "bootstrap".
// "bootstrap" significa inicializar/arrancar a aplicação.
async function bootstrap() {
  // Cria a aplicação NestJS a partir do AppModule.
  const app = await NestFactory.create(AppModule);

  // Faz o servidor escutar a porta definida.
  // Se existir uma variável de ambiente PORT, usa ela.
  // Caso contrário, usa a porta 3000 por padrão.
  await app.listen(process.env.PORT ?? 3000);
}

// Chama a função "bootstrap" para rodar o servidor.
bootstrap();

