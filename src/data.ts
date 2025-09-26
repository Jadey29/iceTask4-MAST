import { Car } from "./types";

// Import images directly
import Car1 from "../assets/Car1.jpg";
import Car2 from "../assets/Car2.jpg";
import Car3 from "../assets/Car3.jpg";

export const sampleCars: Car[] = [
  {
    id: "1",
    make: "Toyota",
    model: "Corolla",
    costPerDay: 50,
    imageUrl: Car1, // 
  },
  {
    id: "2",
    make: "Honda",
    model: "Civic",
    costPerDay: 60,
    imageUrl: Car2, // 
  },
  {
    id: "3",
    make: "Ford",
    model: "Focus",
    costPerDay: 55,
    imageUrl: Car3, 
  },
];
