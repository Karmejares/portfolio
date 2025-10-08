import {
  Avatar,
  Box,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  CardMedia,
  Typography,
} from "@mui/material";
import { CustomPaper } from "../../atoms/CustomPaper";
import { projects } from "../../assets/projects";
import { LinkedButton } from "../../atoms/LinkedButton";

export const ProjectsCard = () => {
  return (
    <CustomPaper
      sx={{
        transition: "all 0.3s ease",
        p: 3,
        bgcolor: "#2E2E2E",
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
        Proyectos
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
        {projects.map(
          ({ name, description, image, alt, preview, link, techStack }) => (
            <Card
              key={name}
              sx={{
                display: "flex",
                justifyContent: "start",
                alignItems: "center",
                flexDirection: "column",
                maxWidth: 345,
              }}
            >
              <CardHeader
                title={name}
                subheader={description}
                avatar={
                  <Avatar
                    variant="square"
                    src={image}
                    alt="nummora Logo"
                    sx={{
                      width: 80,
                      height: 80,
                    }}
                  ></Avatar>
                }
              />
              <CardMedia
                component="img"
                alt={alt}
                height="140"
                image={preview}
              />
              <CardContent>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  fontSize={16}
                >
                  {techStack.join(", ")}
                </Typography>
              </CardContent>
              <CardActions>
                <LinkedButton variant="outlined" color="primary" href={link}>
                  Visitar Projecto
                </LinkedButton>
              </CardActions>
            </Card>
          )
        )}
      </Box>
    </CustomPaper>
  );
};
