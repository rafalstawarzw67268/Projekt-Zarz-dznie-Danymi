# CARRENT

System backendowy i frontendowy wypożyczalni samochodów.

## Technologie
- HTML
- CSS
- JavaScript
- NestJS
- Swagger
- PostgreSQL
- Supabase

## Funkcje
- wyświetlanie floty samochodów
- rezerwacja samochodu
- formularz kontaktowy
- obsługa opinii klientów
- obsługa lokalizacji wypożyczalni
- obsługa pracowników przypisanych do lokalizacji
- integracja frontend-backend przez fetch API
- relacyjna baza danych PostgreSQL
- zapis danych do bazy danych
- API REST

## Endpointy
GET /cars
GET /cars/:id
POST /cars
PUT /cars/:id
DELETE /cars/:id

GET /categories

GET /reservations
GET /reservations/:id
POST /reservations
PUT /reservations/:id
DELETE /reservations/:id

POST /contact
GET /contact

GET /reviews

GET /locations

GET /employees

## Uruchomienie projektu

### Frontend
Uruchomić przez Live Server.

### Backend
npm install
cd carrent-api
 npm run start:dev

### Swagger:
http://localhost:3000/api

## Baza danych
Projekt korzysta z PostgreSQL na platformie Supabase 
https://supabase.com/dashboard/project/boamvacyqlcwmaucbmcq/editor/17546?schema=public

## Encje bazy danych

- cars
- reservations
- customers
- categories
- contact_messages
- payments
- employees
- locations
- reviews
- notifications

## Relacje między tabelami

- reservations.carId → cars.id
- reservations.customerId → customers.id
- reservations.locationId → locations.id
- payments.reservationId → reservations.id
- reviews.customerId → customers.id
- reviews.carId → cars.id
- notifications.customerId → customers.id
- employees.locationId → locations.id
- cars.categoryId → categories.id



