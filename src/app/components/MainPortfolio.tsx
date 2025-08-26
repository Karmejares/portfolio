import * as React from "react";
import { Box, Typography, Button } from "@mui/material";
import { CustomPaper } from "@/app/components/atoms/CustomPaper";
import { SkillsCard } from "./molecules/SkillsCard";
import { LinkedButton } from "./atoms/LinkedButton";

export default function MainPortfolio() {
  return (
    <Box sx={{ p: 4, margin: 2 }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateRows: "1.618fr 1fr",
          gap: 4,
          height: "100vh",
        }}
      >
        <CustomPaper
          sx={{
            display: "grid",
            gridTemplateColumns: "1.618fr 1fr",
            justifyContent: "center",
            textAlign: "center",
            bgcolor: "black",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Button
              variant="contained"
              color="primary"
              sx={{ mt: 4, alignSelf: "center" }}
            >
              Ver mis proyectos
            </Button>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 12,
            }}
          >
            <Typography variant="h4" fontWeight="bold" color="white">
              James Moncada — Desarrollador Web
            </Typography>
            <Typography variant="h6" mt={2} color="white">
              Construyo aplicaciones modernas y escalables con React & Node.js
            </Typography>
          </Box>
        </CustomPaper>

        <CustomPaper>
          <Typography variant="h4" mb={2} sx={{ justifyContent: "start" }}>
            Projectos
          </Typography>
        </CustomPaper>
      </Box>
      <Box
        sx={{
          mt: 6,
          display: "grid",
          gridTemplateColumns: "1.618fr 1fr", // 62% + 38%
          gap: 4,
        }}
      >
        <CustomPaper sx={{ p: 3 }}>
          <Typography variant="h4">Sobre mí</Typography>
          <Typography mt={2}>
            Soy un desarrollador web apasionado por el diseño limpio, el
            rendimiento y la experiencia de usuario.
          </Typography>
        </CustomPaper>

        <SkillsCard />
      </Box>
      <Box
        sx={{
          mt: 6,
          display: "grid",
          gridTemplateColumns: "1.618fr 1fr",
          gap: 4,
        }}
      >
        <CustomPaper sx={{ p: 3 }}>
          <Typography variant="h4">Logros & Testimonios</Typography>
          <Typography mt={2}>Excelente profesional...</Typography>
        </CustomPaper>

        <CustomPaper sx={{ p: 3 }}>
          <Typography variant="h4">Contacto</Typography>
          <LinkedButton
            variant="contained"
            color="secondary"
            href="https://www.linkedin.com/in/james-alexander-moncada-ies/"
          >
            LinkedIn
          </LinkedButton>
          <LinkedButton
            variant="outlined"
            color="primary"
            href="https://github.com/Karmejares"
          >
            GitHub
          </LinkedButton>
        </CustomPaper>
      </Box>
    </Box>
  );
}
