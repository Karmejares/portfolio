"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Box, Typography } from "@mui/material";

export const IntroScreen = ({ onFinish }: { onFinish: () => void }) => {
  const [step, setStep] = useState(0);

  const phrases = [
    "Soy James - desarrollador web.",
    "Mas que en codigo, me enfoco en aprender los conceptos para que el producto que entregue al proyecto venga con mayor valor posible.",
    "Sin más preámbulos, Bienvenido a mi portafolio.",
  ];

  const handleNext = () => {
    if (step < phrases.length - 1) {
      setStep(step + 1);
    } else {
      onFinish();
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: "black",
        color: "white",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        px: 3,
        cursor: step === 1 ? "default" : "pointer",
      }}
      onClick={handleNext}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: "800px" }}
        >
          <Typography variant="h4" gutterBottom>
            {phrases[step]}
          </Typography>
        </motion.div>
      </AnimatePresence>
    </Box>
  );
};
