import { Module } from '@nestjs/common';
import { UserService } from './services/user.service';
import { UsersController } from './controllers/users.controller';
import { CustomerController } from './controllers/costomers.controller';
import { CustomersService } from './services/customer.service';
import { ProductsModule } from 'src/products/products.module';

@Module({
  imports: [ProductsModule],
  controllers: [UsersController, CustomerController],
  providers: [UserService, CustomersService]
})
export class UsersModule { }
