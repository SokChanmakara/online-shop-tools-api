import { IsEnum, IsInt, IsNotEmpty, IsString } from 'class-validator';
import { StatusEnum } from '../enum/status_enum';
import { Order } from '../entities/order.entity';
import { PartialType } from '@nestjs/mapped-types';

export class CreateOrderDto extends PartialType(Order) {
  // @IsString()
  // product_name?: string;
  // @IsInt()
  // quantity?: number;
  // @IsString()
  // buyerId?: string;
  // @IsString()
  // buyerName?: string;
  // @IsEnum(StatusEnum)
  // status: StatusEnum;
}
