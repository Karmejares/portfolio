import { Box, Divider } from "@mui/material";

interface PortfolioSectionProps {
  children: React.ReactNode;
  ref: React.RefObject<HTMLDivElement | null>;
}

export const PortfolioSection = ({ children, ref }: PortfolioSectionProps) => {
  return (
    <Box ref={ref} sx={{ height: "100vh", p: 4 }}>
      <Divider sx={{ borderColor: "#1E1E1E", mb: 10 }} />
      {children}
    </Box>
  );
};
