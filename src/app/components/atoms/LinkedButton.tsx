import { Button, ButtonProps } from "@mui/material";

interface LinkedButtonProps extends ButtonProps<"a"> {
  href: string;
}

export const LinkedButton = ({
  children,
  sx,
  href,
  ...rest
}: LinkedButtonProps) => {
  return (
    <Button
      component="a"
      fullWidth
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      sx={{ mt: 2, ...sx }}
      {...rest}
    >
      {children}
    </Button>
  );
};
