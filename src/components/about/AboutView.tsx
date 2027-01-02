
"use client";

import Image from "next/image";
import { useState } from "react";
import studio from "../../../public/media/studio.jpg";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageFrame } from "@/components/ui/PageFrame";
import { Slide } from "@/components/ui/Slide";
import { SubNav } from "@/components/ui/SubNav";
import drey from "../../../public/media/drey.jpg";
import optimist from "../../../public/media/optimist.jpg";
import jerry from "../../../public/media/jerry.jpeg"

const chapters = [
  {
    tab: "About",
    title: "Independent by nature. Driven by music.",
    body: "Jaymusic Empire is an independent record label based in Lagos, Nigeria, committed to discovering talent, developing artists and bringing exceptional music to life. From music production and recording to artist development, distribution and promotion, we work across the creative and business sides of the industry to help artists build their identities, reach wider audiences and create lasting careers. Our vision is to contribute meaningfully to the evolving sound of Nigerian music while creating opportunities for talent to thrive."
  },
  {
    tab: "Management",
    title: "The people behind the vision.",
    body: "Behind Jaymusic Empire is a team of music professionals and creative minds working to shape talent, develop artists and move the label forward. Meet the individuals bringing experience, vision and direction to our work."
  },
];

const facts = [
  ["Headquarters", "Lagos, Nigeria"],
  ["Core operations", "Music production & artist development"],
  ["Industry focus", "Music, entertainment & talent management"],
];

const management = [
  {
    number: "01",
    name: "Jerry Michael",
    alias: "M Jayz",
    role: "A&R | Talent Manager | Music Executive",
    image: jerry,
    bio: "Jerry Michael, professionally known as M Jayz, is an A&R executive, talent manager, and music business professional shaping the careers of emerging African music talent. An alumnus of the Music Business Academy for Africa, his work spans talent discovery, artist development, producer management, music rights, and project execution.",
  },
  {
    number: "02",
    name: "Irabor Damilare",
    alias: "Drey",
    role: "Music Executive | Artist Manager | A&R | Creative Director",
    image: drey,
    bio: "Irabor “Drey” Damilare is a Nigerian music executive, artist manager, A&R and creative director working at the intersection of music, culture and business. Driven by an early passion for media and entertainment, he brings a creative and business-minded perspective to artist development, talent management and the evolving music industry.",
  },

  {number: "03",
    name:"Optimist",
    alias:"Optimist",
    image: optimist,
    bio:"lawyer, music executive, and business strategist with a focus on the music and entertainment industry. Optimist brings a unique blend of legal expertise and business acumen to the label, ensuring that artists' rights are protected while fostering growth and innovation in the music landscape.",
  }
];

const stats = [
  ["01", "Music"],
  ["02", "Talent"],
  ["03", "Creativity"],
];

export function AboutView() {
  const [active, setActive] = useState(0);
  const chapter = chapters[active];

  return (
    <PageFrame
      title="about"
      meta="Independent recordings · Est. 2026"
      nav={
        <SubNav
          items={chapters.map(({ tab }) => tab)}
          active={active}
          onSelect={setActive}
        />
      }
    >
      <div className="grid gap-4 lg:grid-cols-[2fr_3fr] lg:items-start lg:gap-8">
        <div className="lg:border lg:border-line lg:bg-panel lg:p-8">
          <Image
            src={studio}
            alt="Recording studio control room"
            className="aspect-[4/3] w-full border border-line object-cover"
          />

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
            <h2 className="type-display-lg uppercase text-action">
              {chapter.title}
            </h2>

            <p className="type-body-lg text-muted">
              {chapter.body}
            </p>

            {active === 0 ? (
              <ul className="border-t border-line">
                {facts.map(([key, value]) => (
                  <li key={key} className="row label">
                    <span>{key}</span>
                    <span className="text-right text-action">{value}</span>
                  </li>
                ))}
              </ul>
            ) : (
                 <div className="mt-4 border-t border-line">
  {management.map((person) => (
    <article
      key={person.number}
      className="border-b border-line py-8"
    >
      <div className="grid gap-6 sm:grid-cols-[160px_1fr]">

        {/* Management portrait */}
        <div className="relative aspect-[3/4] w-full overflow-hidden border border-line bg-panel sm:w-[160px]">
          {person.image ? (
            <Image
              src={person.image}
              alt={person.name}
              fill
              sizes="160px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <span className="label text-muted">
                PORTRAIT COMING SOON
              </span>
            </div>
          )}
        </div>

        {/* Management details */}
        <div className="flex flex-col">
          <p className="label text-muted">
            {person.number} / MANAGEMENT
          </p>

          <h3 className="mt-3 type-headline-md uppercase text-action">
            {person.name}
          </h3>

          <p className="label text-muted">
            {person.alias}
          </p>

          <p className="mt-4 label text-action">
            {person.role}
          </p>

          <p className="mt-4 type-body-md text-muted">
            {person.bio}
          </p>
        </div>

      </div>
    </article>
  ))}
</div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/roster">
                Explore Roster →
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                Label Services
              </ButtonLink>
            </div>
          </div>
        </Slide>
      </div>
    </PageFrame>
  );
}
