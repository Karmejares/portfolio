import { Box, Tooltip, Typography } from "@mui/material";
import { techIcons } from "../../assets/techIcons";
import { CustomPaper } from "../../atoms";

export const SkillsCard = () => {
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
        Skills
      </Typography>
      <Box
        sx={{
          justifyContent: "center",
          display: "flex",
          flexWrap: "wrap",
          gap: 4,
          mt: 2,
        }}
      >
        {techIcons.map(({ name, className }) => (
          <Tooltip key={name} title={name} arrow>
            <i
              style={{ fontSize: "4rem", cursor: "pointer" }}
              className={className}
            ></i>
          </Tooltip>
        ))}
      </Box>
    </CustomPaper>
  );
};
