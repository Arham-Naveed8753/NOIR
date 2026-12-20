import { ComeIn } from "@/components/home/ComeIn";
import { Doorway } from "@/components/home/Doorway";
import { FooterEntrance } from "@/components/home/FooterEntrance";
import { Hero } from "@/components/home/Hero";
import { NavTone } from "@/components/home/NavTone";
import { Reel } from "@/components/home/Reel";
import { Statement } from "@/components/home/Statement";
import { WhatWeDo } from "@/components/home/WhatWeDo";
import { Work } from "@/components/home/Work";
import "@/styles/home.css";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <Reel />
      <Work />
      <WhatWeDo />
      <Doorway />
      <ComeIn />
      <FooterEntrance />
      <NavTone />
    </>
  );
}
