import React, { useState } from "react";
import { motion } from "framer-motion";
import { Car } from "../types";

type Props = {
  cars: Car[];
  onOpenBooking: (carId: string, days: number) => void;
  onRequestRefresh: () => void;
};

export default function RentCar({ cars, onOpenBooking }: Props) {
  const [selectedCarId, setSelectedCarId] = useState<string>("");
  const [days, setDays] = useState(1);

  const handleRent = () => {
    if (!selectedCarId) {
      alert("Please select a car");
      return;
    }
    onOpenBooking(selectedCarId, days);
  };

  return (
    <motion.div
      className="rentCarScreen"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div className="screenTitle">Rent a Car</motion.div>

      <motion.div className="formGroup">
        <label className="small">Select Car</label>
        <motion.select whileFocus={{ scale: 1.05 }} value={selectedCarId} onChange={(e) => setSelectedCarId(e.target.value)}>
          <option value="">--Choose--</option>
          {cars.map((car) => (
            <option key={car.id} value={car.id}>
              {car.make} {car.model}
            </option>
          ))}
        </motion.select>
      </motion.div>

      <motion.div className="formGroup">
        <label className="small">Days to Rent</label>
        <motion.input
          type="number"
          min="1"
          whileFocus={{ scale: 1.05 }}
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
        />
      </motion.div>

      <motion.div style={{ display: "flex", gap: 8 }}>
        <motion.button type="button" onClick={handleRent} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          Rent Now
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
