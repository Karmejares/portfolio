"use client";

import { IconButton, Box, Typography, Divider } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import EmailIcon from "@mui/icons-material/Email";
import { useState } from "react";
import { CustomPaper } from "@/app/components/atoms";
import { sub } from "framer-motion/client";

export const EmailForm = () => {
  const [emailCopied, setEmailCopied] = useState(false);

  const handleSend = () => {
    const to = "jamesmoncada0120@gmail.com";
    const subject = "Me interesaría ponerme en contacto contigo";
    const body = "Hola James,\n\nMe gustaría ponerme en contacto contigo.";

    window.location.href = `mailto:${to}${
      subject ? `?subject=${encodeURIComponent(subject)}` : ""
    }${body ? `&body=${encodeURIComponent(body)}` : ""}`;
  };
  const handleCopy = () => {
    navigator.clipboard.writeText("jamesmoncada0120@gmail.com");
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <CustomPaper
      sx={{
        display: "flex",
        flexDirection: "column",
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
          display: "inline-block",
        }}
      >
        Email
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 1,
          mt: 3,
        }}
      >
        <Box
          sx={{
            border: "1px solid #4A4A4A",
            borderRadius: "8px",
            padding: "10px 18px",
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <EmailIcon sx={{ color: "#fff", fontSize: "1.5rem" }} />
          <Divider
            orientation="vertical"
            flexItem
            sx={{ borderColor: "#4A4A4A" }}
          />
          <Typography
            sx={{
              color: "#fff",
              fontWeight: 100,
              fontSize: "0.75rem",
              letterSpacing: "0.02em",
              userSelect: "all",
            }}
          >
            jamesmoncada0120@gmail.com
          </Typography>
        </Box>
        <IconButton color="primary" onClick={handleSend}>
          <SendIcon sx={{ color: "#fff", fontSize: "1.5rem" }} />
        </IconButton>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <IconButton color="primary" onClick={handleCopy}>
            <ContentCopyIcon sx={{ color: "#fff", fontSize: "1.5rem" }} />
          </IconButton>
          {emailCopied && (
            <Typography
              variant="caption"
              style={{
                position: "absolute",
                textAlign: "center",
                fontSize: "1rem",
                top: -40,
                color: "#fff",
              }}
            >
              ¡Copiado!
            </Typography>
          )}
        </Box>
      </Box>
    </CustomPaper>
  );
};
