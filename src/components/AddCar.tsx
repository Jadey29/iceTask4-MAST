import React, { useState } from "react";
import { Car } from "../types";

type Props = {
  onAddCar: (car: Omit<Car, "id">) => void;
};

export default function AddCar({ onAddCar }: Props) {
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [costPerDay, setCostPerDay] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!make || !model || !costPerDay) {
      alert("Please fill all required fields");
      return;
    }
    onAddCar({
      make,
      model,
      costPerDay: parseFloat(costPerDay),
      imageUrl: imageUrl || "https://picsum.photos/300/200"
    });
    setMake("");
    setModel("");
    setCostPerDay("");
    setImageUrl("");
    alert("Car added successfully!");
  }

  return (
    <div>
      <div className="screenTitle">Add Car (Admin)</div>
      <form onSubmit={handleSubmit}>
        <div className="formGroup">
          <label>Make</label>
          <input value={make} onChange={(e) => setMake(e.target.value)} />
        </div>
        <div className="formGroup">
          <label>Model</label>
          <input value={model} onChange={(e) => setModel(e.target.value)} />
        </div>
        <div className="formGroup">
          <label>Cost per day</label>
          <input
            type="number"
            value={costPerDay}
            onChange={(e) => setCostPerDay(e.target.value)}
          />
        </div>
        <div className="formGroup">
          <label>Image URL (optional)</label>
          <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
        </div>
        <button type="submit">Add Car</button>
      </form>
    </div>
  );
}
