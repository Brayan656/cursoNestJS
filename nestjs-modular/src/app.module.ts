import { HttpModule, HttpService, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { UsersModule } from './users/users.module';
import { DatabasesModule } from './databases/databases.module';

@Module({
  imports: [ProductsModule, UsersModule, HttpModule, DatabasesModule],
  controllers: [AppController],
  providers: [
    AppService,
    {//para inyeccion de dependencias
      //Usar este metodo principalmente pára conexion a bases de datos, no para consumir un API
      /**
       * Metodo antiguo con la version de nestjs previa a la 8
       */
      provide: 'TASK',
      useFactory: async (http: HttpService) => {
        const task = await http.get('https://jsonplaceholder.typicode.com/todos').toPromise();
        return task.data;
      },
      inject: [HttpService]
      /**
       * para versiones posteriores a la o es de la siguinte manera:
       * 
       * instalar axios de @nesrjs
       * npm i @nestjs/axios axios
       * 
       * 
       * importtar
       * import { HttpModule, HttpService } from '@nestjs/axios';
       * import { lastValueFrom } from 'rxjs';
import { DatabasesModule } from './databases/databases.module';
       * 
       * para finalizar, el metodo useFactory queda de la siguiente manera:
       * 
        useFactory: async (http: HttpService) => {
          const request = http.get('https://jsonplaceholder.typicode.com/todos');
          const task = await lastValueFrom(request);
          return task.data;
        },
       * 
       */
    }
  ],
})
export class AppModule { }
