import { Controller, Get, Param, Query } from '@nestjs/common';

@Controller('task')
export class TaskController {

    @Get('/Test')
    getTestTask(){
        return 'hola mundo';
    }

    @Get('/Test2/:id')
    getTestTask2(@Param() param:any ){
        return 'valor por @param = '+ param.id;
    }

    @Get('/Test3/id')
    getTestTask3(@Param() id:string ){
        return 'valor por @param = '+ id;
    }
    @Get('/Test4')
    getTestTask4(@Query('id') id: string ){
        return 'valor por @param = '+ id;
    }
}
