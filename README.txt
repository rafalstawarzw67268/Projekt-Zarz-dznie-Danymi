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
POST /reservations
GET /reservations
PUT /reservations/:id
DELETE /reservations/:id
POST /contact

## Uruchomienie projektu

### Frontend
Uruchomić przez Live Server.

### Backend
cd carrent-api
npm install
npm run start:dev

#Bash
npm install
npm run start:dev

Swagger:
http://localhost:3000/api

## Baza danych
Projekt korzysta z PostgreSQL na platformie Supabase hasło do niego Morderca1332



