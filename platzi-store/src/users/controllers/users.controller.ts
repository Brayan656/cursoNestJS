import {
    Controller,
    Get,
    Query,
    Param,
    Post,
    Body,
    Put,
    Delete,
    HttpStatus,
    HttpCode,
    Res,
} from '@nestjs/common';

import { Response } from 'express';
import { ParseIntPipe } from '../../common/parse-int.pipe';
import { CreateUserDto, UpdateUserDto } from '../DTOs/User.dto';
import { UserService } from '../services/user.service';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Users')
@Controller('Users')
export class UsersController {
    constructor(private userService: UserService) { }

    @Get()
    getProducts(
        @Query('limit') limit = 100,
        @Query('offset') offset = 0,
        @Query('brand') brand: string,
    ) {
        return this.userService.findAll();
    }

    @Get('filter')
    @ApiOperation({description:'descripcion del endpoint'})
    getProductFilter() {
        return `yo soy un filter`;
    }

    @Get(':id/Orders')
    getOrders(@Param('id') id: number) {
        return this.userService.getOrderByUsers(id);
    }

    @Get(':userId')
    @HttpCode(HttpStatus.ACCEPTED)
    getOne(@Param('userId', ParseIntPipe) productId: number) {
        return this.userService.findOne(productId);
    }

    @Post()
    create(@Body() payload: CreateUserDto) {
        return this.userService.create(payload);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() payload: UpdateUserDto) {
        return this.userService.update(+id, payload);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.userService.remove(+id);
    }
}