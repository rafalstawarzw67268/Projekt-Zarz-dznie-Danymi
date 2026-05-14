import { Module } from '@nestjs/common';
import { CarsModule } from './cars/cars.module';
import { ReservationsModule } from './reservations/reservations.module';
import { CategoriesModule } from './categories/categories.module';
import { ContactModule } from './contact/contact.module';

@Module({
  imports: [CarsModule, ReservationsModule, CategoriesModule, ContactModule],
})
export class AppModule {}