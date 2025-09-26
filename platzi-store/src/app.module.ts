import { Module } from '@nestjs/common';
import { ConfigModule } from "@nestjs/config";
import { HttpModule, HttpService } from '@nestjs/axios';
import { lastValueFrom } from 'rxjs';
import Joi from 'joi';//validacion de variables de entorno, se instalapnpm i --save joi


import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { UsersModule } from './users/users.module';
import { DatabasesModule } from './databases/databases.module';
import { enviroments } from "./enviroments";
import config from './config';



@Module({
  imports: [
    ProductsModule,
    UsersModule,
    HttpModule,
    DatabasesModule,
    ConfigModule.forRoot({
      envFilePath: enviroments[process.env.NODE_ENV ?? 'dev'] || '.env',
      load: [config],
      isGlobal: true,
      validationSchema: Joi.object({
        API_KEY: Joi.number().required(),
        DATABASE_NAME: Joi.string().required(),
        DATABASE_PORT: Joi.number().required(),

        POSTGRES_DB:Joi.string().required(),
        POSTGRES_USER:Joi.string().required(),
        POSTGRES_PASSWORD:Joi.string().required(),
        POSTGRES_PORT:Joi.number().required(),
        POSTGRES_HOST:Joi.string().required(),
      })
    })
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {//para inyeccion de dependencias
      //Usar este metodo principalmente pára conexion a bases de datos, no para consumir un API
      provide: 'TASK',
      useFactory: async (http: HttpService) => {
        const request = http.get('https://jsonplaceholder.typicode.com/todos');
        const task = await lastValueFrom(request);
        return task.data;
      },
      inject: [HttpService]
    } //ver COMENTARIO #1
  ],
})
export class AppModule { }



/**  COMENTARIO #1
 * Metodo antiguo con la version de nestjs previa a la 8
 * se debe importar:
 * import { HttpModule, HttpService, Module } from '@nestjs/common';
provide: 'TASK',
useFactory: async (http: HttpService) => {
  const task = await http.get('https://jsonplaceholder.typicode.com/todos').toPromise();
  return task.data;
},
inject: [HttpService]
*/
/**
 * para versiones posteriores a la o es de la siguinte manera:
 * 
 * instalar axios de @nesrjs
 * npm i @nestjs/axios axios
 * 
 * 
 * importtar
 import { HttpModule, HttpService } from '@nestjs/axios';
 import { lastValueFrom } from 'rxjs';
 import { enviroments } from './enviroments';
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