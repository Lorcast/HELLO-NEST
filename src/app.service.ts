// Importa o decorator Injectable do NestJS.
// @Injectable() marca essa classe como um serviço que pode ser injetado em outros lugares.
import { Injectable } from '@nestjs/common';

// Define a classe AppService como um serviço injetável.
@Injectable()
export class AppService {
  // Método que retorna uma string simples.
  // Esse método será chamado pelo AppController.
  getHello(): string {
    return 'Hello World!';
  }
}

