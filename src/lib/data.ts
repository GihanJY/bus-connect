import type { Schedule, Route, Bus } from './types';
import { subDays, addDays, formatISO } from 'date-fns';

export const routes: Route[] = [
  { id: 'R1', departureCity: 'New York', arrivalCity: 'Boston', distanceKm: 350 },
  { id: 'R2', departureCity: 'Los Angeles', arrivalCity: 'San Francisco', distanceKm: 615 },
  { id: 'R3', departureCity: 'Chicago', arrivalCity: 'Detroit', distanceKm: 455 },
  { id: 'R4', departureCity: 'Boston', arrivalCity: 'New York', distanceKm: 350 },
  { id: 'R5', departureCity: 'San Francisco', arrivalCity: 'Los Angeles', distanceKm: 615 },
];

export const buses: Bus[] = [
    { id: 'B1', name: 'Express Liner', capacity: 50, amenities: ['WiFi', 'Restroom', 'Power Outlets'] },
    { id: 'B2', name: 'Comfort Cruiser', capacity: 45, amenities: ['WiFi', 'Restroom', 'Power Outlets', 'Reclining Seats'] },
    { id: 'B3', name: 'City Hopper', capacity: 55, amenities: ['WiFi', 'Power Outlets'] },
];

const today = new Date();

export const schedules: Schedule[] = [
  {
    id: 'S1',
    routeId: 'R1',
    busId: 'B1',
    departureTime: new Date(new Date().setHours(8, 0, 0, 0)).toISOString(),
    arrivalTime: new Date(new Date().setHours(12, 30, 0, 0)).toISOString(),
    price: 45.0,
    seatsAvailable: 23,
  },
  {
    id: 'S2',
    routeId: 'R1',
    busId: 'B2',
    departureTime: new Date(new Date().setHours(14, 0, 0, 0)).toISOString(),
    arrivalTime: new Date(new Date().setHours(18, 30, 0, 0)).toISOString(),
    price: 55.0,
    seatsAvailable: 10,
  },
  {
    id: 'S3',
    routeId: 'R2',
    busId: 'B1',
    departureTime: new Date(new Date().setHours(9, 30, 0, 0)).toISOString(),
    arrivalTime: new Date(new Date().setHours(15, 30, 0, 0)).toISOString(),
    price: 75.0,
    seatsAvailable: 40,
  },
  {
    id: 'S4',
    routeId: 'R2',
    busId: 'B3',
    departureTime: new Date(new Date().setHours(22, 0, 0, 0)).toISOString(),
    arrivalTime: new Date(addDays(new Date(), 1).setHours(4, 0, 0, 0)).toISOString(),
    price: 68.0,
    seatsAvailable: 5,
  },
    {
    id: 'S5',
    routeId: 'R3',
    busId: 'B2',
    departureTime: new Date(new Date().setHours(7, 0, 0, 0)).toISOString(),
    arrivalTime: new Date(new Date().setHours(12, 0, 0, 0)).toISOString(),
    price: 60.0,
    seatsAvailable: 15,
  },
   {
    id: 'S6',
    routeId: 'R4',
    busId: 'B1',
    departureTime: addDays(new Date(), 1).toISOString(),
    arrivalTime: addDays(new Date(), 1).toISOString(),
    price: 45.0,
    seatsAvailable: 30,
  },
];

export const uniqueDepartureCities = [...new Set(routes.map(r => r.departureCity))];
export const uniqueArrivalCities = [...new Set(routes.map(r => r.arrivalCity))];
