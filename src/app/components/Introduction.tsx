"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Box, Button, Typography } from "@mui/material";

export default function IntroScreen({ onFinish }: { onFinish: () => void }) {
  const [step, setStep] = useState(0);
  const [language, setLanguage] = useState<"es" | "en" | null>(null);

  const phrases = [
    "Soy James - desarrollador web.",
    "I also speak English, so which language would you like to continue?",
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

  const handleLanguageSelect = (lang: "es" | "en") => {
    setLanguage(lang);
    handleNext();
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
      onClick={step !== 1 ? handleNext : undefined}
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

          {step === 1 && (
            <Box mt={3} display="flex" gap={2} justifyContent="center">
              <Button
                variant="contained"
                color="primary"
                onClick={() => handleLanguageSelect("es")}
              >
                Español
              </Button>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => handleLanguageSelect("en")}
              >
                English
              </Button>
            </Box>
          )}
        </motion.div>
      </AnimatePresence>
    </Box>
  );
}
