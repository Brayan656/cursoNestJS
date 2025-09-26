import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class ParseIntPipe2 implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    const val= parseInt(value,10)
    if (isNaN(val)) {
      throw new BadRequestException('el valor ingresado no es numero')
    }
    return val;
  }
}
