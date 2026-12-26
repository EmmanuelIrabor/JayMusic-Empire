"use client";

import Image from "next/image";
import { useState } from "react";
import studio from "../../../public/media/studio.jpg";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageFrame } from "@/components/ui/PageFrame";
import { Slide } from "@/components/ui/Slide";
import { SubNav } from "@/components/ui/SubNav";

const chapters = [
  { tab: "House", title: "Built for permanence.", body: "Jaymusic Empire is an independent recording house operating across London, Lagos, and Los Angeles. We reject disposable release cycles in favor of tactile 180g vinyl pressings, analog mastering, and enduring artist monographs." },
  { tab: "Studios", title: "Three rooms.", body: "Studio details are coming soon." },
  { tab: "Desk", title: "Leadership.", body: "Leadership profiles are coming soon." },
];
const facts = [["Sonic standard", "24-bit analog tape & spatial"], ["Physical edition", "180g monochrome pressings"], ["Footprint", "London · Lagos · LA"]];
const stats = [["03", "Studios"], ["16", "Monographs"], ["180G", "Virgin vinyl"]];

export function AboutView() {
  const [active, setActive] = useState(0);
  const chapter = chapters[active];

  return (
    <PageFrame title="The house" meta="Independent recordings · Est. 2026" nav={<SubNav items={chapters.map(({ tab }) => tab)} active={active} onSelect={setActive} />}>
      <div className="grid gap-4 lg:grid-cols-[2fr_3fr] lg:items-start lg:gap-8">
        <div className="lg:border lg:border-line lg:bg-panel lg:p-8">
          <Image src={studio} alt="Recording studio control room" className="aspect-[4/3] w-full border border-line object-cover" />
          <dl className="mt-6 hidden grid-cols-3 border-t border-line pt-6 lg:grid">
            {stats.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="label">{label}</dt>
                <dd className="type-headline-md text-action">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Slide index={active}>
          <div className="flex flex-col gap-4">
            <p className="label">Chapter 0{active + 1}</p>
            <h2 className="type-display-lg uppercase text-action">{chapter.title}</h2>
            <p className="type-body-lg text-muted">{chapter.body}</p>
            <ul className="border-t border-line">
              {facts.map(([key, value]) => (
                <li key={key} className="row label"><span>{key}</span><span className="text-right text-action">{value}</span></li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/roster">Explore Roster →</ButtonLink>
              <ButtonLink href="/services" variant="secondary">Label Services</ButtonLink>
            </div>
          </div>
        </Slide>
      </div>
    </PageFrame>
  );
}
