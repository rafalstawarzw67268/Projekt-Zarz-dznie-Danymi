import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { pool } from '../database';

@Controller('employees')
@ApiTags('employees')
export class EmployeesController {
  @Get()
  @ApiOperation({ summary: 'Pobiera pracowników wraz z lokalizacją' })
  async findAll() {
    const result = await pool.query(`
      SELECT 
        employees.id,
        employees.full_name,
        employees.phone,
        employees.email,
        employees.position,
        locations.city AS location_city,
        locations.address AS location_address
      FROM employees
      LEFT JOIN locations ON employees."locationId" = locations.id
      ORDER BY employees.id ASC
    `);

    return result.rows;
  }
}