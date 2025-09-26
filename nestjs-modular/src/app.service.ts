import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  /**
   *
   */
  constructor(@Inject('API_KEY') private apiKey:string,@Inject('TASK') private task:any) {
    
  }
  getHello(): string {
    return `Hello World! ${this.apiKey}`;
  }
}
