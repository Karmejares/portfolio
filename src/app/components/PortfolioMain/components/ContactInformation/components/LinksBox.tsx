import { CustomPaper, LinkedButton } from "@/app/components/atoms";
import { Box, Typography } from "@mui/material";

type ButtonColor =
  | "inherit"
  | "primary"
  | "secondary"
  | "success"
  | "error"
  | "info"
  | "warning";

const links: { href: string; iconClass: string; color: ButtonColor }[] = [
  {
    href: "https://www.linkedin.com/in/james-alexander-moncada-ies/",
    iconClass: "devicon-linkedin-plain colored",
    color: "inherit",
  },
  {
    href: "https://github.com/Karmejares",
    iconClass: "devicon-github-original-wordmark",
    color: "inherit",
  },
];

export const LinksBox = () => (
  <CustomPaper
    sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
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
      Redes Sociales
    </Typography>
    <Box sx={{ display: "flex", flexDirection: "row", gap: 2 }}>
      {links.map((link) => (
        <LinkedButton key={link.href} href={link.href} color={link.color}>
          <i
            style={{
              fontSize: "4rem",
              cursor: "pointer",
              color: link.href.includes("github") ? "#fff" : undefined,
            }}
            className={link.iconClass}
          ></i>
        </LinkedButton>
      ))}
    </Box>
  </CustomPaper>
);
