"use client";

import React from "react";
import { NatureHero } from "./NatureHero";
import { NatureProjects } from "./NatureProjects";
import { NatureAboutSkills } from "./NatureAboutSkills";
import { NatureTimeline } from "./NatureTimeline";
import { NatureContact } from "./NatureContact";

export function BodyNavigationPortfolio() {
  return (
    <div className="relative z-10 w-full text-[#18261e]">
      <NatureHero />
      <NatureProjects />
      <NatureAboutSkills />
      <NatureTimeline />
      <NatureContact />
    </div>
  );
}
