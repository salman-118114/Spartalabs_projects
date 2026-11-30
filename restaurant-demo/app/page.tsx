import { Nav, Hero, Ticker, Story } from "@/components/Top";
import { Signatures, Menu, Tasting, Reviews } from "@/components/Middle";
import { Reserve, Visit, Footer } from "@/components/Bottom";

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <Story />
        <Signatures />
        <Menu />
        <Tasting />
        <Reviews />
        <Reserve />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
