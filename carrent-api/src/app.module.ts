import { Module } from '@nestjs/common';
import { CarsModule } from './cars/cars.module';
import { ReservationsModule } from './reservations/reservations.module';
import { CategoriesModule } from './categories/categories.module';
import { ContactModule } from './contact/contact.module';
import { ReviewsModule } from './reviews/reviews.module';
import { LocationsModule } from './locations/locations.module';
import { EmployeesModule } from './employees/employees.module';

@Module({
  imports: [CarsModule, ReservationsModule, CategoriesModule, ContactModule, ReviewsModule, LocationsModule, EmployeesModule],
})
export class AppModule {}