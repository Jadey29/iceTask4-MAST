import React from "react";
import { motion } from "framer-motion";
import { Booking, Car } from "../types";

type Props = {
  booking: Booking;
  car: Car;
};

export default function Confirmation({ booking, car }: Props) {
  return (
    <motion.div
      className="confirmationScreen"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5 }}
    >
      <h2>Booking Confirmed ✅</h2>
      <p>
        Car: {car.make} {car.model}
      </p>
      <p>Days Booked: {booking.days}</p>
      <p>Total Due: ${booking.totalCost}</p>
    </motion.div>
  );
}
