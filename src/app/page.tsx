import { Explorer } from "@/components/Explorer";
import { Hero } from "@/components/Hero";
import { Purchase } from "@/components/Purchase";
import { Faq, Geometry, Handmade, Intro, Parts, Specs } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Explorer />
      <Handmade />
      <Parts />
      <Intro />
      <Geometry />
      <Specs />
      <Purchase />
      <Faq />
    </>
  );
}
