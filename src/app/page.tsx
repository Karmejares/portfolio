"use client";

import { useState } from "react";
import IntroScreen from "./components/Introduction";
import MainPortfolio from "./components/MainPortfolio";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  return showIntro ? (
    <IntroScreen onFinish={() => setShowIntro(false)} />
  ) : (
    <MainPortfolio />
  );
}
