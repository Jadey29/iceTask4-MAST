import React from "react";
import { motion } from "framer-motion";
import { Booking, Car } from "../types";

type Props = {
  booking: Booking;
  car: Car;
  onConfirm: () => void;
  onCancel: () => void;
};

export default function BookingModal({ booking, car, onConfirm, onCancel }: Props) {
  return (
    <motion.div
      className="bookingModal"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
    >
      <h3>Confirm Booking</h3>
      <p>
        Car: {car.make} {car.model}
      </p>
      <p>Days: {booking.days}</p>
      <p>Total: ${booking.totalCost}</p>
      <motion.div style={{ display: "flex", gap: 8 }}>
        <motion.button onClick={onConfirm} whileHover={{ scale: 1.05 }}>
          Confirm
        </motion.button>
        <motion.button onClick={onCancel} whileHover={{ scale: 1.05 }}>
          Cancel
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
