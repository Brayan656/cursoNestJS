import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Brand {
  @PrimaryGeneratedColumn()
  id: number;
  @Column({type:'varchar',length:25})
  name: string;
  @Column({type:'image'})
  image: string;
}