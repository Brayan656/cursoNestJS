import { Product } from "src/products/entities/product.entity";
import { User } from "./Users";

export class Order{
    date:Date;
    user:User
    prodcts:Product[];
}