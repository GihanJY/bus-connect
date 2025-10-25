import type { User as FirebaseUser } from 'firebase/auth';

export interface User extends FirebaseUser {
  // Custom properties can be added here
}

export interface Bus {
  id: string;
  name: string;
  capacity: number;
  amenities: string[];
}

export interface Route {
  id: string;
  departureCity: string;
  arrivalCity: string;
  distanceKm: number;
}

export interface Schedule {
  id: string;
  routeId: string;
  busId: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  seatsAvailable: number;
}

export interface Booking {
  id: string;
  userId: string;
  scheduleId: string;
  seatsBooked: number;
  totalPrice: number;
  bookingDate: string;
}

export interface SearchCriteria {
  departureCity: string;
  arrivalCity: string;
  travelDate: Date;
}
