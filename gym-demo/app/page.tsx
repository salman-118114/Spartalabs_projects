import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import { Marquee, Manifesto, Programs, Numbers } from "@/components/Sections1";
import { Schedule, Coaches, Testimonials } from "@/components/Sections2";
import { Membership, Trial, FAQ, Footer } from "@/components/Sections3";

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Manifesto />
        <Programs />
        <Numbers />
        <Schedule />
        <Coaches />
        <Testimonials />
        <Membership />
        <Trial />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
