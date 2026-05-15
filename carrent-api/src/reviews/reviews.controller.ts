import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { pool } from '../database';

@Controller('reviews')
@ApiTags('reviews')
export class ReviewsController {
  @Get()
  @ApiOperation({ summary: 'Pobiera opinie klientów' })
  async findAll() {
    const result = await pool.query(`
      SELECT 
        reviews.id,
        customers.full_name AS customer,
        cars.name AS car,
        reviews.rating,
        reviews.comment
      FROM reviews
      JOIN customers ON reviews."customerId" = customers.id
      JOIN cars ON reviews."carId" = cars.id
      ORDER BY reviews.id ASC
    `);

    return result.rows;
  }
}