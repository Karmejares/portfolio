import { Paper, PaperProps } from "@mui/material";

export const CustomPaper = ({ children, sx, ...rest }: PaperProps) => {
  return (
    <Paper
      sx={{
        borderRadius: 12,
        p: 4,
        elevation: 3,
        ...sx,
      }}
      {...rest}
    >
      {children}
    </Paper>
  );
};
