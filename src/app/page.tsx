"use client";

import { useState } from "react";
import { IntroScreen } from "./components/PortfolioMain/components";
import PortfolioMain from "./components/PortfolioMain/PortfolioMain";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  return showIntro ? (
    <IntroScreen onFinish={() => setShowIntro(false)} />
  ) : (
    <PortfolioMain />
  );
}
