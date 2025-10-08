import { IconButton, ButtonProps } from "@mui/material";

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
    <IconButton
      component="a"
      width="100%"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      sx={{ mt: 2, ...sx }}
      {...rest}
    >
      {children}
    </IconButton>
  );
};
