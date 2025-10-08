import * as React from "react";

export const useMainPortfolio = () => {
  const homeRef = React.useRef<HTMLDivElement | null>(null);
  const projectsRef = React.useRef<HTMLDivElement | null>(null);
  const aboutRef = React.useRef<HTMLDivElement | null>(null);

  const [activeSection, setActiveSection] = React.useState("home");

  const [visibleSections, setVisibleSections] = React.useState({
    home: true,
    projects: false,
    about: false,
  });

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  React.useEffect(() => {
    const sections = [
      { id: "home", ref: homeRef },
      { id: "projects", ref: projectsRef },
      { id: "about", ref: aboutRef },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          setVisibleSections((prev) => ({
            ...prev,
            [id]: entry.isIntersecting,
          }));

          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        });
      },
      {
        threshold: 0.3,
      }
    );

    sections.forEach(({ ref, id }) => {
      if (ref.current) {
        ref.current.id = id;
        observer.observe(ref.current);
      }
    });

    return () => observer.disconnect();
  }, []);

  return {
    homeRef,
    projectsRef,
    aboutRef,
    activeSection,
    visibleSections,
    scrollToSection,
  };
};
