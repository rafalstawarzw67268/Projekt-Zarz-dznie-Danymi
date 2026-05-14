import { Controller, Get } from '@nestjs/common';
import {
  ApiOperation,
  ApiResponse,
  ApiTags
} from '@nestjs/swagger';

@ApiTags('categories')
@Controller('categories')
export class CategoriesController {

  private categories = [
    {
      id: 1,
      name: 'Miejskie'
    },
    {
      id: 2,
      name: 'Kompakt'
    },
    {
      id: 3,
      name: 'SUV'
    },
    {
      id: 4,
      name: 'Premium'
    },
    {
      id: 5,
      name: 'Dostawcze'
    }
  ];

  @Get()
  @ApiOperation({ summary: 'Pobiera wszystkie kategorie' })
  @ApiResponse({
    status: 200,
    description: 'Lista kategorii została pobrana'
  })
  findAll() {
    return this.categories;
  }
}