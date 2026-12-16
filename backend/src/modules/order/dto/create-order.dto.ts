import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsString,
  Length,
  Matches,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { InsuredPersonDto } from './insured-person.dto';

export class CreateOrderDto {
  @IsInt()
  @Min(1)
  planId!: number;

  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  buyerFirstName!: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  buyerLastName!: string;

  @IsEmail()
  @Length(1, 255)
  email!: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 30)
  @Matches(/^[0-9+\-\s()]+$/)
  phone!: string;

  @IsString()
  @IsNotEmpty()
  shippingAddress!: string;

  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(10)
  @ValidateNested({ each: true })
  @Type(() => InsuredPersonDto)
  insuredPersons!: InsuredPersonDto[];
}
