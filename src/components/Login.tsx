import React, { useState } from "react";
import { motion } from "framer-motion";
import { UserType } from "../types";

type Props = {
  onLogin: (type: UserType) => void;
};

export default function Login({ onLogin }: Props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [type, setType] = useState<UserType>("customer");

  function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    if (type === "admin") {
      if (username === "admin" && password === "admin123") onLogin("admin");
      else alert("Invalid admin credentials");
    } else {
      if (username === "customer" && password === "customer123")
        onLogin("customer");
      else alert("Invalid customer credentials");
    }
  }

  return (
    <motion.div
      className="loginScreen"
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="screenTitle"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 120 }}
      >
        Login
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="formGroup">
          <label className="small">Username</label>
          <motion.input
            whileFocus={{ scale: 1.05 }}
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="formGroup">
          <label className="small">Password</label>
          <motion.input
            whileFocus={{ scale: 1.05 }}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="formGroup">
          <label className="small">I am a</label>
          <motion.select
            value={type}
            onChange={(e) => setType(e.target.value as UserType)}
            whileFocus={{ scale: 1.05 }}
          >
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </motion.select>
        </div>

        <motion.div
          style={{ display: "flex", gap: 8 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Login
          </motion.button>

          <motion.button
            type="button"
            className="secondary"
            onClick={() => {
              setUsername(type === "admin" ? "admin" : "customer");
              setPassword(type === "admin" ? "admin123" : "customer123");
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Fill Demo
          </motion.button>
        </motion.div>
      </motion.form>
    </motion.div>
  );
}
