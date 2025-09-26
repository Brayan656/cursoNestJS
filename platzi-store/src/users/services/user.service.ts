import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from '../entities/Users';
import { CreateUserDto, UpdateUserDto } from '../DTOs/User.dto';
import { ProductsService } from 'src/products/services/products.service';
import { Order } from '../entities/Order.entitie';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class UserService {
    constructor(
        private productService: ProductsService,
        private configService: ConfigService
    ) {
    }

    private counterId = 1;
    private users: User[] = [{
        id: 1,
        name: 'alguien',
        lastName: 'x',
        phone: '54444'
    }]
    findAll() {
        console.log(this.configService.get('API_KEY'));
        console.log(this.configService.get('DATABASE_NAME'));
        
        return this.users;
    }

    findOne(id: number) {
        const product = this.users.find((item) => item.id === id);
        if (!product) {
            throw new NotFoundException(`User #${id} not found`);
        }
        return product;
    }

    create(payload: CreateUserDto) {
        console.log(payload);
        this.counterId = this.counterId + 1;
        const newProduct = {
            id: this.counterId,
            ...payload,
        };
        this.users.push(newProduct);
        return newProduct;
    }

    update(id: number, payload: UpdateUserDto) {
        const user = this.findOne(id);
        const index = this.users.findIndex((item) => item.id === id);
        this.users[index] = {
            ...user,
            ...payload,
        };
        return this.users[index];
    }

    remove(id: number) {
        const index = this.users.findIndex((item) => item.id === id);
        if (index === -1) {
            throw new NotFoundException(`User #${id} not found`);
        }
        this.users.splice(index, 1);
        return true;
    }

    getOrderByUsers(id: number): Order {
        const user = this.findOne(id);
        return {
            date: new Date(),
            user,
            prodcts: this.productService.findAll()
        }
    }
}
