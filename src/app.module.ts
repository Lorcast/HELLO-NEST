// Importa o decorator @Module do NestJS.
// Ele serve para transformar essa classe em um módulo do Nest.
import { Module } from '@nestjs/common';

// Importa o controlador principal da aplicação (AppController).
// O controlador define as rotas, ou seja, os "caminhos" que podemos acessar no servidor.
import { AppController } from './app.controller';

// Importa o serviço principal da aplicação (AppService).
// O serviço é responsável por conter as regras de negócio e devolver os dados.
import { AppService } from './app.service';

// Aqui definimos o módulo principal da aplicação.
// O decorator @Module recebe um objeto de configuração.
@Module({
  // imports: [] → onde importaríamos outros módulos, caso existissem.
  imports: [],

  // controllers: [AppController] → define quais controladores fazem parte desse módulo.
  controllers: [AppController],

  // providers: [AppService] → define os serviços que podem ser usados pelos controladores.
  providers: [AppService],
})

// Exporta a classe AppModule.
// Essa é a classe que vai ser carregada no main.ts para iniciar o app.
export class AppModule {}

