import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateContactMessageDto } from './dto/create-contact-message.dto';
import { pool } from '../database';

@ApiTags('contact')
@Controller('contact')
export class ContactController {

  @Post()
  @ApiOperation({ summary: 'Wysyła wiadomość kontaktową' })
  @ApiResponse({
    status: 201,
    description: 'Wiadomość kontaktowa została wysłana',
  })
  async create(@Body() body: CreateContactMessageDto) {

    const result = await pool.query(
      `INSERT INTO contact_messages (name, email, message)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [
        body.name,
        body.email,
        body.message,
      ],
    );

    return {
      message: 'Wiadomość kontaktowa została zapisana w bazie danych',
      data: result.rows[0],
    };
  }
  @Get()
@ApiOperation({ summary: 'Pobiera wszystkie wiadomości kontaktowe' })
@ApiResponse({
  status: 200,
  description: 'Lista wiadomości została pobrana'
})
async findAll() {
  const result = await pool.query(
    'SELECT * FROM contact_messages ORDER BY id ASC'
  );

  return result.rows;
}
}