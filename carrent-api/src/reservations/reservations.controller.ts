import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { pool } from '../database';
import { CreateReservationDto } from './dto/create-reservation.dto';

@ApiTags('reservations')
@Controller('reservations')
export class ReservationsController {
  @Get()
  @ApiOperation({ summary: 'Pobiera wszystkie rezerwacje' })
  @ApiResponse({
    status: 200,
    description: 'Lista rezerwacji została pobrana',
  })
  async findAll() {
    const result = await pool.query(
      'SELECT * FROM reservations ORDER BY id ASC',
    );

    return result.rows;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Pobiera rezerwację po ID' })
  @ApiResponse({
    status: 200,
    description: 'Rezerwacja została pobrana',
  })
  async findOne(@Param('id') id: string) {
    const result = await pool.query(
      'SELECT * FROM reservations WHERE id = $1',
      [id],
    );

    return result.rows[0];
  }

  @Post()
  @ApiOperation({ summary: 'Tworzy nową rezerwację' })
  @ApiResponse({
    status: 201,
    description: 'Rezerwacja została utworzona',
  })
  async create(@Body() body: CreateReservationDto) {
    const result = await pool.query(
      `INSERT INTO reservations 
      ("carId", "customerName", phone, "pickupLocation", "startDate", "endDate", status)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *`,
      [
        body.carId,
        body.customerName,
        body.phone,
        body.pickupLocation,
        body.startDate,
        body.endDate,
        body.status,
      ],
    );

    return {
      message: 'Utworzono rezerwację w bazie danych',
      data: result.rows[0],
    };
  }

  @Put(':id')
  @ApiOperation({ summary: 'Edytuje rezerwację' })
  @ApiResponse({
    status: 200,
    description: 'Rezerwacja została zaktualizowana',
  })
  async update(@Param('id') id: string, @Body() body: CreateReservationDto) {
    const result = await pool.query(
      `UPDATE reservations
       SET "carId" = $1,
           "customerName" = $2,
           phone = $3,
           "pickupLocation" = $4,
           "startDate" = $5,
           "endDate" = $6,
           status = $7
       WHERE id = $8
       RETURNING *`,
      [
        body.carId,
        body.customerName,
        body.phone,
        body.pickupLocation,
        body.startDate,
        body.endDate,
        body.status,
        id,
      ],
    );

    return {
      message: `Edytowano rezerwację ${id}`,
      data: result.rows[0],
    };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Usuwa rezerwację' })
  @ApiResponse({
    status: 200,
    description: 'Rezerwacja została usunięta',
  })
  async remove(@Param('id') id: string) {
    await pool.query('DELETE FROM reservations WHERE id = $1', [id]);

    return {
      message: `Usunięto rezerwację ${id}`,
    };
  }
}