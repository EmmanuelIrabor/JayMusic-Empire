"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PageFrame } from "@/components/ui/PageFrame";
import { Slide } from "@/components/ui/Slide";
import { SubNav } from "@/components/ui/SubNav";
import { TrackList } from "@/components/ui/TrackList";
import { releases } from "@/lib/content";

const filters = [
  { label: "All (07)", formats: ["LP", "EP", "7\"", "12\""] },
  { label: "LP / Vinyl", formats: ["LP", "12\""] },
  { label: "EP / Single", formats: ["EP", "7\""] },
];

export function ReleasesView() {
  const [filter, setFilter] = useState(0);
  const [active, setActive] = useState(0);
  const release = releases[active];
  const visible = releases.filter(({ format }) => filters[filter].formats.includes(format));
  const step = (offset: number) => setActive((active + offset + releases.length) % releases.length);
  const selectFilter = (next: number) => {
    setFilter(next);
    setActive(releases.findIndex(({ format }) => filters[next].formats.includes(format)));
  };

  return (
    <PageFrame
      title="The catalog"
      meta="07 releases · 2024–2026"
      nav={
        <>
          <div className="w-full lg:hidden"><SubNav items={releases.map((_, i) => `0${i + 1}`)} active={active} onSelect={setActive} /></div>
          <div className="hidden lg:block"><SubNav items={filters.map(({ label }) => label)} active={filter} onSelect={selectFilter} /></div>
        </>
      }
    >
      <div className="grid gap-4 lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-8">
        <div className="hidden lg:block">
          <Slide index={filter}>
            <ul className="list">
              {visible.map((item) => (
                <li key={item.code} className={item.code === release.code ? "bg-panel" : ""}>
                  <button type="button" aria-pressed={item.code === release.code} onClick={() => setActive(releases.indexOf(item))} className="list-item list-item-interactive w-full px-2 text-left">
                    <span className="label">{item.code}</span>
                    <span className="list-body type-title-lg font-[family-name:var(--font-syne)] uppercase text-action">{item.title}</span>
                    <span className="label">{item.artist} · {item.year} {item.format}</span>
                    <span className="label !text-action">View →</span>
                  </button>
                </li>
              ))}
            </ul>
          </Slide>
        </div>
        <Slide index={active}>
          <article className="flex flex-col gap-3 lg:border lg:border-line lg:bg-panel lg:p-8">
            <p className="label flex justify-between"><span className="text-action">{release.code}</span><span>{release.format} {release.year}</span></p>
            {release.image ? (
              <Image src={release.image} alt={release.artist} className="aspect-[4/3] w-full border border-line object-cover" />
            ) : (
              <div className="grid aspect-[4/3] place-items-center border border-line"><span className="disc size-40" aria-hidden /></div>
            )}
            <h2 className="type-headline-lg uppercase text-action">{release.title}</h2>
            <p className="label">{release.artist}</p>
            <TrackList tracks={release.tracks} />
            <button type="button" className="btn btn-primary !hidden lg:!inline-flex">Listen Preview</button>
          </article>
        </Slide>
      </div>
      <div className="grid grid-cols-[1fr_2fr_1fr] gap-1 lg:hidden">
        <button type="button" className="btn btn-secondary" aria-label="Previous release" onClick={() => step(-1)}>←</button>
        <button type="button" className="btn btn-primary">Listen</button>
        <button type="button" className="btn btn-secondary" aria-label="Next release" onClick={() => step(1)}>→</button>
      </div>
      <Link href="/releases/new" className="btn btn-secondary btn-sm self-end">+ Add release</Link>
    </PageFrame>
  );
}
