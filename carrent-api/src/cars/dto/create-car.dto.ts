import { ApiProperty } from '@nestjs/swagger';

export class CreateCarDto {

  @ApiProperty()
  name!: string;

  @ApiProperty()
  category!: string;

  @ApiProperty()
  seats!: number;

  @ApiProperty()
  gearbox!: string;

  @ApiProperty()
  fuel!: string;

  @ApiProperty()
  year!: number;

  @ApiProperty()
  mileage!: string;

  @ApiProperty()
  description!: string;

  @ApiProperty()
  image!: string;

  @ApiProperty()
  price!: number;

  @ApiProperty()
  price1_3!: number;

  @ApiProperty()
  price4_7!: number;

  @ApiProperty()
  price8_14!: number;

  @ApiProperty()
  price15plus!: number;
}