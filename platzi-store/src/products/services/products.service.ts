import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Product } from '../entities/product.entity';
import { CreateProductDto, UpdateProductDto } from '../DTOs/products.dtos';

@Injectable()
export class ProductsService {



  constructor(
    @InjectRepository(Product)
    private productRepo: Repository<Product>) {
  }

  async findAll() {
    return await this.productRepo.find();
  }

  async findOne(id: number) {
    const product =await this.productRepo.findOne(id);
    if (!product) {
      throw new NotFoundException(`Product #${id} not found`);
    }
    return product;
  }

  create(payload: CreateProductDto) {

    const newProduct = this.productRepo.create(payload);
    return this.productRepo.save(newProduct);

  }

  async update(id: number, payload: UpdateProductDto) {
    const product = await this.productRepo.findOne(id) || new Product();
    this.productRepo.merge(product, payload);
    return this.productRepo.save(product);
  }

  remove(id: number) {
    return this.productRepo.delete(id);
  }
}
