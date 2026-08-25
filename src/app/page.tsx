"use client";

import React from "react";
import { EditorialNav } from "@/components/editorial/EditorialNav";
import { EditorialHero } from "@/components/editorial/EditorialHero";
import { EditorialWork } from "@/components/editorial/EditorialWork";
import { EditorialAbout } from "@/components/editorial/EditorialAbout";
import { EditorialProcess } from "@/components/editorial/EditorialProcess";
import { EditorialServices } from "@/components/editorial/EditorialServices";
import { EditorialContact } from "@/components/editorial/EditorialContact";
import { EditorialFooter } from "@/components/editorial/EditorialFooter";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fcfbf9] text-[#121614] selection:bg-[#224330] selection:text-[#fcfbf9]">
      <EditorialNav />
      <EditorialHero />
      <EditorialWork />
      <EditorialAbout />
      <EditorialProcess />
      <EditorialServices />
      <EditorialContact />
      <EditorialFooter />
    </main>
  );
}
