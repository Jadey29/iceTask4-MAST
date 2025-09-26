export interface Car {
  id: string;
  make: string;
  model: string;
  costPerDay: number;
  imageUrl: string;
}

export interface Booking {
  carId: string;
  days: number;
  totalCost: number;
}

export type UserType = "admin" | "customer";