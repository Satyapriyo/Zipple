import Image from "next/image";

import Hero from "@/components/landing/Hero";
import Credibility from "@/components/landing/Credibility";
import Problem from "@/components/landing/Problem";
import Performance from "@/components/landing/Performance";
import Features from "@/components/landing/Features";
import Comparison from "@/components/landing/Comparison";
import Audience from "@/components/landing/Audience";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";
import NoSSR from "@/components/NoSSR";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <NoSSR>
        <Hero />
        <Credibility />
        <Problem />
        <Performance />
        <Features />
        <Comparison />
        <Audience />
        <CTA />
        <Footer />
      </NoSSR>
    </main>
  );
}
