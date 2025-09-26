import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Car, Booking, UserType } from "./types";
import { sampleCars } from "./data";
import Login from "./components/Login";
import AddCar from "./components/AddCar";
import RentCar from "./components/RentCar";
import BookingModal from "./components/BookingModal";
import Confirmation from "./components/Confirmation";

type Screen = "login" | "add" | "rent" | "confirm";

export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const [userType, setUserType] = useState<UserType | null>(null);
  const [cars, setCars] = useState<Car[]>(() => {
    try {
      const raw = localStorage.getItem("cars_v1");
      if (raw) return JSON.parse(raw) as Car[];
    } catch {}
    return sampleCars;
  });

  const [booking, setBooking] = useState<Booking | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  useEffect(() => {
    localStorage.setItem("cars_v1", JSON.stringify(cars));
  }, [cars]);

  function handleLogin(type: UserType) {
    setUserType(type);
    setScreen(type === "admin" ? "add" : "rent");
  }

  function handleLogout() {
    setUserType(null);
    setScreen("login");
    setBooking(null);
    setConfirmedBooking(null);
  }

  function handleAddCar(newCar: Omit<Car, "id">) {
    const car: Car = { ...newCar, id: Date.now().toString() };
    setCars((c) => [car, ...c]);
  }

  function handleOpenBooking(carId: string, days: number) {
    const car = cars.find((c) => c.id === carId)!;
    const totalCost = car.costPerDay * days;
    const b: Booking = { carId, days, totalCost };
    setBooking(b);
  }

  function handleConfirmBooking() {
    if (!booking) return;
    setConfirmedBooking(booking);
    setBooking(null);
    setScreen("confirm");
  }

  function handleCancelBooking() {
    setBooking(null);
  }

  // Inline styles to force centering
  const styles = {
    app: {
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      backgroundColor: '#f5f7fb',
      fontFamily: 'Arial, sans-serif'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      maxWidth: '1000px',
      backgroundColor: 'white',
      padding: '20px 30px',
      borderRadius: '12px',
      boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
      marginBottom: '30px'
    },
    container: {
      width: '100%',
      maxWidth: '1200px',
      display: 'flex',
      justifyContent: 'center'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '30px',
      width: '100%',
      maxWidth: '1000px'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
      padding: '30px',
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center',
      textAlign: 'center' as const
    },
    screenTitle: {
      fontSize: '24px',
      fontWeight: 'bold',
      marginBottom: '25px',
      color: '#2c3e50',
      textAlign: 'center' as const,
      width: '100%'
    },
    carList: {
      marginTop: '20px',
      width: '100%',
      display: 'flex',
      flexDirection: 'column' as const,
      alignItems: 'center'
    },
    carItem: {
      margin: '12px 0',
      padding: '15px',
      borderRadius: '10px',
      border: '1px solid #eee',
      backgroundColor: '#fafafa',
      width: '100%',
      maxWidth: '350px',
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      transition: 'all 0.3s ease'
    },
    carThumb: {
      width: '80px',
      height: '60px',
      borderRadius: '6px',
      objectFit: 'cover' as const
    },
    makeModel: {
      fontWeight: 'bold',
      fontSize: '16px',
      color: '#2c3e50'
    },
    price: {
      color: '#27ae60',
      fontWeight: '600',
      margin: '3px 0'
    },
    small: {
      fontSize: '12px',
      color: '#7f8c8d'
    },
    modalBack: {
      position: 'fixed' as const,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    },
    modalBox: {
      backgroundColor: 'white',
      padding: '30px',
      borderRadius: '12px',
      maxWidth: '400px',
      width: '90%',
      textAlign: 'center' as const
    },
    button: {
      backgroundColor: '#3498db',
      color: 'white',
      border: 'none',
      padding: '12px 15px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: '600',
      fontSize: '16px',
      margin: '8px 0',
      width: '100%',
      maxWidth: '300px'
    },
    buttonSecondary: {
      backgroundColor: '#95a5a6'
    }
  };

  return (
    <div style={styles.app}>
      {/* Header */}
      <div style={styles.header}>
        <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#2c3e50' }}>🚗 CarBooking</div>
        {userType && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '14px', color: '#666' }}>
              Signed in as {userType}
            </span>
            <button 
              style={{...styles.button, ...styles.buttonSecondary, maxWidth: '120px'}}
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        )}
      </div>

      {/* Main Grid */}
      <div style={styles.container}>
        <div style={styles.grid}>
          {/* Left column: Screens */}
          <div style={styles.card}>
            <AnimatePresence mode="wait">
              {screen === "login" && (
                <motion.div
                  key="login"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.4 }}
                >
                  <Login onLogin={handleLogin} />
                </motion.div>
              )}

              {screen === "add" && userType === "admin" && (
                <motion.div
                  key="add"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                >
                  <AddCar onAddCar={handleAddCar} />
                </motion.div>
              )}

              {screen === "rent" && userType === "customer" && (
                <motion.div
                  key="rent"
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -60 }}
                  transition={{ duration: 0.5 }}
                >
                  <RentCar
                    cars={cars}
                    onOpenBooking={handleOpenBooking}
                    onRequestRefresh={() => setCars((s) => [...s])}
                  />
                </motion.div>
              )}

              {screen === "confirm" && confirmedBooking && (
                <motion.div
                  key="confirm"
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -60 }}
                  transition={{ duration: 0.5 }}
                >
                  <Confirmation
                    booking={confirmedBooking}
                    car={cars.find((c) => c.id === confirmedBooking.carId)!}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right column: Car List */}
          <motion.div
            style={styles.card}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div style={styles.screenTitle}>Available Cars</div>
            <div style={styles.carList}>
              {cars.map((c) => (
                <motion.div
                  key={c.id}
                  style={styles.carItem}
                  whileHover={{ scale: 1.03 }}
                >
                  <img
                    style={styles.carThumb}
                    src={c.imageUrl}
                    alt={`${c.make} ${c.model}`}
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/80x60/cccccc/666666?text=Car+Image';
                    }}
                  />
                  <div style={{ textAlign: 'left', flex: 1 }}>
                    <div style={styles.makeModel}>
                      {c.make} {c.model}
                    </div>
                    <div style={styles.price}>${c.costPerDay}/day</div>
                    <div style={styles.small}>ID: {c.id}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Booking modal with animation */}
      <AnimatePresence>
        {booking && (
          <motion.div
            style={styles.modalBack}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              style={styles.modalBox}
              initial={{ scale: 0.8, y: -20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              <BookingModal
                booking={booking}
                car={cars.find((c) => c.id === booking.carId)!}
                onConfirm={handleConfirmBooking}
                onCancel={handleCancelBooking}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}