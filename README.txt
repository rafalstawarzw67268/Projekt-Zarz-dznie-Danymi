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




