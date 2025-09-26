import { ApiProperty, PartialType } from "@nestjs/swagger"
import { IsNotEmpty, IsString } from "class-validator"

export class CreateUserDto{
    @IsString()
    @IsNotEmpty()
    @ApiProperty({description:'descripcion del campo'})
    readonly name:string
    @IsString()
    @IsNotEmpty()
    readonly lastName:string
    @IsString()
    @IsNotEmpty()
    readonly phone:string
}
export class UpdateUserDto extends PartialType(CreateUserDto){}