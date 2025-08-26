import { Box, Tooltip, Typography } from "@mui/material";
import { CustomPaper } from "../atoms/CustomPaper";
import { techIcons } from "../assets/techIcons";

export const SkillsCard = () => {
  return (
    <CustomPaper sx={{ p: 3 }}>
      <Typography variant="h4">Skills</Typography>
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
              style={{ fontSize: "3rem", cursor: "pointer" }}
              className={className}
            ></i>
          </Tooltip>
        ))}
      </Box>
    </CustomPaper>
  );
};
