import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import HowItWorks from "@/components/HowItWorks";
import Why from "@/components/Why";
import Stats from "@/components/Stats";
import Faq from "@/components/Faq";
import LeadForm from "@/components/LeadForm";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <HowItWorks />
      <Why />
      <Stats />
      <Faq />
      <LeadForm />
    </>
  );
}