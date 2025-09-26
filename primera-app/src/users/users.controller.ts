import { Controller, Get, Req, Res } from '@nestjs/common';
import { Response , Request} from 'express'
@Controller('users')
export class UsersController {

    @Get('holaUser')
    getHolaUser(@Req() req:Request, @Res() res:Response) {
        console.log(req);
        console.log(res);
        
        res.status(200).json({
            message:" aqui va un mensaje "
        })
    }


}
