import { Explorer } from "@/components/Explorer";
import { Hero } from "@/components/Hero";
import { Manual } from "@/components/Manual";
import { Parts } from "@/components/Parts";
import { Purchase } from "@/components/Purchase";
import { Faq, Geometry, Handmade, Intro, Specs } from "@/components/Sections";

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
      <Manual />
      <Purchase />
      <Faq />
    </>
  );
}
