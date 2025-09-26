import { Global, Module } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { Client } from 'pg';//cliente de base de datos postgres: pnpm i pg @types/pg
import { TypeOrmModule } from '@nestjs/typeorm';

import config from 'src/config';

const API_KEY = '123456'
const API_KEY_PROD = 'PROD_123456'
/**
 * se debe mirar como declarar las variables de entorno.
 */


/**
 * Para hacer consultas

 client.query('Select * from Tabla', (err, res) => {
   console.log(err);
   console.log(res);
 })
   
 */
@Global()
@Module({
    imports: [
        TypeOrmModule.forRootAsync({
            inject:[],
            useFactory(configService: ConfigType<typeof config>) {
                const {
                    user,
                    host,
                    database,
                    password,
                    port
                } = configService.postgres;

                return {
                    type:'postgres',
                    host,
                    port,
                    username:user,
                    password,
                    database,
                    synchronize:true,
                    autoLoadEntities:true,
                }
            },
        })
    ],
    providers: [
        {//para inyeccion de dependencias en forma de objetos
            provide: 'API_KEY',
            useValue: process.env.NODE_ENV === 'prod' ? API_KEY_PROD : API_KEY
        },
        {//para inyeccion de dependencias de forma asyncrona o con otras variables necesarias
            provide: 'PG',
            useFactory(configService: ConfigType<typeof config>) {
                const {
                    user,
                    host,
                    database,
                    password,
                    port
                } = configService.postgres;


                const client = new Client({
                    user,
                    host,
                    database,
                    password,
                    port
                });
                client.connect();
            },
            inject: [config.KEY]
        },
    ],
    exports: ['API_KEY', 'PG',TypeOrmModule]
})
export class DatabasesModule { }
