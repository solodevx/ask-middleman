import { AboutIntro } from "@/components/site/AboutIntro";
import { RealEstateBand, SuitesBand } from "@/components/site/Brands";
import { Cities } from "@/components/site/Cities";
import { ContactBand } from "@/components/site/ContactBand";
import { Hero } from "@/components/site/Hero";
import { Kinds } from "@/components/site/Kinds";
import { Listings } from "@/components/site/Listings";
import { Questions } from "@/components/site/Questions";
import { SellBand } from "@/components/site/SellBand";
import { homeListings } from "@/data/home";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Kinds />
      <AboutIntro />
      <RealEstateBand />
      <SuitesBand />
      <Listings listings={homeListings} />
      <Cities />
      <SellBand />
      <Questions />
      <ContactBand />
    </>
  );
}
