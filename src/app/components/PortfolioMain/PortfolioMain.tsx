import * as React from "react";
import { AppBar, Toolbar, Button, Box, Typography, Fade } from "@mui/material";
import { SkillsCard, ProjectsCard, AboutMeCard, EmailForm } from "./components";
import { LinksBox } from "./components/ContactInformation/components/LinksBox";
import { ProfileImage } from "./components";
import { PortfolioSection } from "../atoms/PortfolioSection";
import { useMainPortfolio } from "@/app/hooks/MainPortfolioHook";

export default function MainPortfolio() {
  const {
    homeRef,
    projectsRef,
    aboutRef,
    activeSection,
    visibleSections,
    scrollToSection,
  } = useMainPortfolio();

  return (
    <Box sx={{ p: 0, m: 0, scrollBehavior: "smooth" }}>
      <AppBar
        position="fixed"
        sx={{
          bgcolor: "#4a9c8c",
          boxShadow: 3,
          backdropFilter: "blur(10px)",
        }}
      >
        <Toolbar sx={{ justifyContent: "center", gap: 4 }}>
          {[
            { id: "home", label: "Inicio", ref: homeRef },
            { id: "projects", label: "Proyectos", ref: projectsRef },
            { id: "about", label: "Sobre mí", ref: aboutRef },
          ].map((btn) => (
            <Button
              key={btn.id}
              color="inherit"
              onClick={() => scrollToSection(btn.ref)}
              sx={{
                borderBottom:
                  activeSection === btn.id ? "2px solid white" : "none",
                color:
                  activeSection === btn.id ? "white" : "rgba(255,255,255,0.7)",
                fontWeight: activeSection === btn.id ? "bold" : "normal",
                transition: "all 0.3s ease",
              }}
            >
              {btn.label}
            </Button>
          ))}
        </Toolbar>
      </AppBar>

      <Box ref={homeRef} sx={{ pt: 10, p: 4, margin: 2 }}>
        <Fade in={visibleSections.home} timeout={600}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1.618fr 1fr",
              gap: 4,
              height: "90vh",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <ProfileImage />
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 12,
              }}
            >
              <Typography variant="h4" fontWeight="bold" color="white">
                Soy James Moncada Desarrollador Web
              </Typography>
              <Typography variant="h6" mt={4} color="white">
                Mi objetivo es entregar aplicaciones modernas y escalables con
                React & Node.js
              </Typography>
            </Box>
          </Box>
        </Fade>
      </Box>

      <PortfolioSection ref={projectsRef}>
        <Fade in={visibleSections.projects} timeout={600}>
          <Box>
            <ProjectsCard />
          </Box>
        </Fade>
      </PortfolioSection>

      <PortfolioSection ref={aboutRef}>
        <Fade in={visibleSections.about} timeout={600}>
          <Box>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1.618fr 1fr",
                gap: 4,
              }}
            >
              <AboutMeCard />
              <SkillsCard />
            </Box>

            <Box
              sx={{
                mt: 6,
                display: "grid",
                gridTemplateColumns: "1fr 1.618fr",
                gap: 4,
              }}
            >
              <LinksBox />
              <EmailForm />
            </Box>
          </Box>
        </Fade>
      </PortfolioSection>
    </Box>
  );
}
