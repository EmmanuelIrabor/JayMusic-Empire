"use client";

import Link from "next/link";
import { useState } from "react";
import { PageFrame } from "@/components/ui/PageFrame";
import { Slide } from "@/components/ui/Slide";
import { SubNav } from "@/components/ui/SubNav";
import { artists } from "@/lib/content";
import { ArtistCard } from "./ArtistCard";

const names = artists.map(({ name }) => name);

export function RosterView() {
  const [view, setView] = useState(0);
  const [single, setSingle] = useState(0);
  const shown = view === 0 ? artists : [artists[view - 1]];

  return (
    <PageFrame
      title="The roster"
      meta="02 flagship artists"
      nav={
        <>
          <div className="w-full lg:hidden"><SubNav items={names} active={single} onSelect={setSingle} /></div>
          <div className="hidden lg:block"><SubNav items={["Diptych view", ...names]} active={view} onSelect={setView} /></div>
        </>
      }
    >
      <div className="lg:hidden">
        <Slide index={single}><ArtistCard artist={artists[single]} /></Slide>
      </div>
      <div className="hidden lg:block">
        <Slide index={view}>
          <div className={`grid ${view === 0 ? "grid-cols-2" : "mx-auto w-full max-w-2xl"}`}>
            {shown.map((artist) => <ArtistCard key={artist.code} artist={artist} />)}
          </div>
        </Slide>
      </div>
      <Link href="/roster/new" className="btn btn-secondary btn-sm self-end">+ Add artist</Link>
    </PageFrame>
  );
}
