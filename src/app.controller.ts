// Importa os decorators Controller e Get do NestJS.
// - @Controller → transforma a classe em um controlador de rotas.
// - @Get → cria uma rota do tipo GET (quando acessamos no navegador ou Postman).
import { Controller, Get } from '@nestjs/common';

// Importa o serviço AppService, que contém a lógica para devolver a mensagem "Hello World".
import { AppService } from './app.service';

// Define que essa classe é um controlador.
// O decorator @Controller() indica isso.
// Se tivesse um caminho dentro, exemplo @Controller('users'), a rota seria /users.
@Controller()
export class AppController {
  // Injeção de dependência do AppService.
  // Isso permite usar os métodos do AppService dentro do controlador.
  constructor(private readonly appService: AppService) {}

  // Cria uma rota GET no caminho "/".
  // Ou seja: quando acessamos http://localhost:3000/, esse método será executado.
  @Get()
  getHello(): string {
    // Retorna o resultado do método getHello() que está no AppService.
    return this.appService.getHello();
  }
}
