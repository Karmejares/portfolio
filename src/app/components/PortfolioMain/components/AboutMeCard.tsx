import { Typography } from "@mui/material";
import { CustomPaper } from "../../atoms";

export const AboutMeCard = () => {
  return (
    <CustomPaper
      sx={{
        transition: "all 0.3s ease",
        boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
        "&:hover": {
          boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
          transform: "translateY(-4px)",
        },
      }}
    >
      <Typography
        variant="h4"
        sx={{
          color: "#6bb5a2",
          fontWeight: "bold",
          mb: 3,
          display: "inline-block",
          pb: 1,
        }}
      >
        Sobre mí
      </Typography>

      <Typography
        variant="body1"
        sx={{ color: "#e6f1f5", mb: 2, lineHeight: 1.8 }}
      >
        Soy un desarrollador web enfocado en el diseño limpio, el rendimiento y
        la experiencia de usuario.
      </Typography>

      <Typography
        variant="body1"
        sx={{ color: "#e6f1f5", mb: 2, lineHeight: 1.8 }}
      >
        Aprendo nuevas tecnologías constantemente y me adapto a las necesidades
        del proyecto.
      </Typography>

      <Typography
        variant="body1"
        sx={{ color: "#e6f1f5", mb: 2, lineHeight: 1.8 }}
      >
        Soy un apoyo para mi equipo de trabajo, no solo en el desarrollo, sino
        también en la comunicación y la organización.
      </Typography>

      <Typography variant="body1" sx={{ color: "#e6f1f5", lineHeight: 1.8 }}>
        Parte de mi formación incluye inteligencia emocional; además, leo sobre
        psicología y desarrollo habilidades blandas.
      </Typography>
    </CustomPaper>
  );
};
