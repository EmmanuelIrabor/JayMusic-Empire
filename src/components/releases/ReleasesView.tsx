"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PageFrame } from "@/components/ui/PageFrame";
import { Slide } from "@/components/ui/Slide";
import { SubNav } from "@/components/ui/SubNav";
import { TrackList } from "@/components/ui/TrackList";
import { releases, songsCleared } from "@/lib/content";

const pad = (value: number) => String(value).padStart(2, "0");

const tabs = [
  { label: "Releases", items: releases },
  { label: "Songs Cleared", items: songsCleared },
];

export function ReleasesView() {
  const [tab, setTab] = useState(0);
  const [active, setActive] = useState(0);
  const { items } = tabs[tab];
  const item = items[active];

  const selectTab = (next: number) => {
    setTab(next);
    setActive(0);
  };
  const step = (offset: number) => setActive((active + offset + items.length) % items.length);

  return (
    <PageFrame
      title="The catalog"
      meta={`${pad(releases.length)} release · ${pad(songsCleared.length)} songs cleared`}
      nav={
        <div className="flex w-full flex-col gap-2 lg:w-auto">
          <SubNav items={tabs.map(({ label }) => label)} active={tab} onSelect={selectTab} />
          {items.length > 1 && (
            <div className="lg:hidden">
              <SubNav items={items.map((_, index) => pad(index + 1))} active={active} onSelect={setActive} />
            </div>
          )}
        </div>
      }
    >
      <div className="grid gap-4 lg:grid-cols-[3fr_2fr] lg:items-start lg:gap-8">
        <div className="hidden lg:block lg:pt-[3.8125rem]">
          <Slide index={tab}>
            <ul className="list">
              {items.map((entry, index) => (
                <li key={entry.title} className={index === active ? "bg-panel" : ""}>
                  <button type="button" aria-pressed={index === active} onClick={() => setActive(index)} className="list-item list-item-interactive w-full px-2 text-left">
                    <span className="label">{entry.code ?? pad(index + 1)}</span>
                    <span className="list-body type-title-lg font-[family-name:var(--font-syne)] uppercase text-action">{entry.title}</span>
                    <span className="label">{entry.artist}</span>
                    {/* <span className="label !text-action">View →</span> */}
                  </button>
                </li>
              ))}
            </ul>
          </Slide>
        </div>
        <Slide index={tab * 100 + active}>
          <article className="flex flex-col gap-3 lg:border lg:border-line lg:bg-panel lg:p-8">
            <p className="label flex justify-between">
              <span className="text-action">{item.code ?? pad(active + 1)}</span>
              <span>{item.format ?? "Cleared"}</span>
            </p>
            {item.image ? (
              <Image src={item.image} alt={`${item.title} cover`} width={800} height={800} className="aspect-square w-full border border-line object-cover" />
            ) : (
              <div className="grid aspect-square place-items-center border border-line">
                <span className="disc size-40" aria-hidden />
              </div>
            )}
            <h2 className="type-headline-lg uppercase text-action">{item.title}</h2>
            <p className="label">{item.artist}</p>
            {item.credit && <p className="label">{item.credit}</p>}
            {item.tracks && <TrackList tracks={item.tracks} />}
          </article>
        </Slide>
      </div>
      {items.length > 1 && (
        <div className="grid grid-cols-2 gap-1 lg:hidden">
          <button type="button" className="btn btn-secondary" aria-label="Previous" onClick={() => step(-1)}>←</button>
          <button type="button" className="btn btn-secondary" aria-label="Next" onClick={() => step(1)}>→</button>
        </div>
      )}
    </PageFrame>
  );
}
