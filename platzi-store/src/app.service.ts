import { Inject, Injectable } from '@nestjs/common';
import { ConfigService, ConfigType } from '@nestjs/config';
import config from './config';
import { Client } from 'pg';

@Injectable()
export class AppService {

  constructor(
    //private configService: ConfigService,
    @Inject(config.KEY) private configType: ConfigType<typeof config>,
    @Inject('TASK') private task: any,
    @Inject('PG') private clientePG: Client
  ) {

  }
  getHello(): string {
    //return `Hello World! ${this.configService.get('API_KEY')}`;
    return `Hello World! ${this.configType.apiKey}`;
  }

  getTabla() {
    return new Promise((resolve, reject) => {
      const resultado = this.clientePG.query('Select * from Tabla', (err, res) => {
        if (err) {
          reject(err);
        }
        resolve(res);
      })

    })
  }
}
