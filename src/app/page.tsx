// src/app/page.tsx
import React from "react";
import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import Features from "@/components/home/Features";
import AiAutopilot from "@/components/home/AiAutopilot";
import Integrations from "@/components/home/Integrations";
import Testimonials from "@/components/home/Testimonials";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* 1. Hero Spotlight & Sandbox Panel */}
      <Hero />

      {/* 2. Scaled Proof-Points Stats Bar */}
      <Stats />

      {/* 3. Flags and Features Selector Tabs */}
      <Features />

      {/* 4. AI Autopilot Automation sandbox */}
      <AiAutopilot />

      {/* 5. ERP API integrations compatibility showcase */}
      <Integrations />

      {/* 6. Finance leaders Testimonials slider */}
      <Testimonials />

      {/* 7. Conversion CTA Calculator */}
      <CTA />
    </div>
  );
}
