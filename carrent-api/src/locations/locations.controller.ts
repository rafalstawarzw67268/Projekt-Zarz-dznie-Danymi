import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { pool } from '../database';

@Controller('locations')
@ApiTags('locations')
export class LocationsController {
  @Get()
  @ApiOperation({ summary: 'Pobiera lokalizacje z liczbą pracowników' })
  async findAll() {
    const result = await pool.query(`
      SELECT 
        locations.id,
        locations.city,
        locations.address,
        locations.phone,
        COUNT(employees.id) AS employees_count
      FROM locations
      LEFT JOIN employees ON employees."locationId" = locations.id
      GROUP BY locations.id, locations.city, locations.address, locations.phone
      ORDER BY locations.id ASC
    `);

    return result.rows;
  }
}