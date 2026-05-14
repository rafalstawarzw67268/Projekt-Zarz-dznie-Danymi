import { CreateCarDto } from './dto/create-car.dto';
import { pool } from '../database';
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body
} from '@nestjs/common';

import {
  ApiOperation,
  ApiResponse,
  ApiTags
} from '@nestjs/swagger';

@ApiTags('cars')
@Controller('cars')
export class CarsController {


@Get()
@ApiOperation({ summary: 'Pobiera wszystkie samochody' })
@ApiResponse({
  status: 200,
  description: 'Lista samochodów została pobrana poprawnie'
})
async findAll() {
  const result = await pool.query(
    'SELECT * FROM cars ORDER BY id ASC'
  );

  return result.rows;
}
@Get(':id')
@ApiOperation({ summary: 'Pobiera samochód po ID' })
@ApiResponse({
  status: 200,
  description: 'Samochód został pobrany',
})
async findOne(@Param('id') id: string) {
  const result = await pool.query(
    'SELECT * FROM cars WHERE id = $1',
    [id],
  );

  return result.rows[0];
}

@Post()
@ApiOperation({ summary: 'Dodaje nowy samochód' })
@ApiResponse({
  status: 201,
  description: 'Samochód został dodany',
})
async create(@Body() body: CreateCarDto) {
  const result = await pool.query(
    `INSERT INTO cars
    (name, category, seats, gearbox, fuel, year, mileage, description, image, price, price1_3, price4_7, price8_14, price15plus)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
    RETURNING *`,
    [
      body.name,
      body.category,
      body.seats,
      body.gearbox,
      body.fuel,
      body.year,
      body.mileage,
      body.description,
      body.image,
      body.price,
      body.price1_3,
      body.price4_7,
      body.price8_14,
      body.price15plus,
    ],
  );

  return {
    message: 'Dodano samochód do bazy danych',
    data: result.rows[0],
  };
}

@Put(':id')
@ApiOperation({ summary: 'Edytuje samochód' })
@ApiResponse({
  status: 200,
  description: 'Samochód został zaktualizowany',
})
async update(@Param('id') id: string, @Body() body: CreateCarDto) {
  const result = await pool.query(
    `UPDATE cars
     SET name = $1,
         category = $2,
         seats = $3,
         gearbox = $4,
         fuel = $5,
         year = $6,
         mileage = $7,
         description = $8,
         image = $9,
         price = $10,
         price1_3 = $11,
         price4_7 = $12,
         price8_14 = $13,
         price15plus = $14
     WHERE id = $15
     RETURNING *`,
    [
      body.name,
      body.category,
      body.seats,
      body.gearbox,
      body.fuel,
      body.year,
      body.mileage,
      body.description,
      body.image,
      body.price,
      body.price1_3,
      body.price4_7,
      body.price8_14,
      body.price15plus,
      id,
    ],
  );

  return {
    message: `Edytowano samochód ${id}`,
    data: result.rows[0],
  };
}

  @Delete(':id')
  @ApiOperation({ summary: 'Usuwa samochód' })
  @ApiResponse({
  status: 200,
  description: 'Samochód został usunięty'
})
@Delete(':id')
@ApiOperation({ summary: 'Usuwa samochód' })
@ApiResponse({
  status: 200,
  description: 'Samochód został usunięty'
})
async remove(@Param('id') id: string) {

  await pool.query(
    'DELETE FROM cars WHERE id = $1',
    [id],
  );

  return {
    message: `Usunięto samochód ${id}`,
  };
}
}