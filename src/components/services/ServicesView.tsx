"use client";

import Image from "next/image";
import { useState } from "react";
import studio from "../../../public/media/studio.jpg";
import { PageFrame } from "@/components/ui/PageFrame";
import { Slide } from "@/components/ui/Slide";
import { SubNav } from "@/components/ui/SubNav";
import { services } from "@/lib/content";

export function ServicesView() {
  const [active, setActive] = useState(0);
  const service = services[active];

  return (
    <PageFrame title="Label services" meta="04 disciplines · Bespoke retainers" nav={<div className="w-full lg:hidden"><SubNav items={services.map(({ tab }) => tab)} active={active} onSelect={setActive} /></div>}>
      <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
        <ul className="list hidden lg:block">
          {services.map(({ title, summary }, index) => (
            <li key={title} className={index === active ? "bg-panel" : ""}>
              <button type="button" aria-pressed={index === active} onClick={() => setActive(index)} className="list-item list-item-interactive w-full px-4 py-6 text-left">
                <span className="label">0{index + 1}</span>
                <span className="list-body">
                  <span className="type-headline-md font-[family-name:var(--font-syne)] uppercase text-action">{title}</span>
                  <span className="label">{summary}</span>
                </span>
                <span className="label">Inspect →</span>
              </button>
            </li>
          ))}
        </ul>
        <Slide index={active}>
          <article className="flex flex-col gap-4 lg:border lg:border-line lg:bg-panel lg:p-8">
            <p className="label">JME-SVC-0{active + 1}</p>
            <Image src={studio} alt="Recording studio control room" className="aspect-video w-full border border-line object-cover" />
            <h2 className="type-headline-lg uppercase text-action">{service.title}</h2>
            <p className="type-body-md text-muted">{service.body || "Full details are coming soon."}</p>
            {/* <ul className="border-t border-line">
              {service.includes.map((item) => (
                <li key={item} className="row label"><span className="text-action">{item}</span><span>Included</span></li>
              ))}
            </ul> */}
            {/* <a href="mailto:jaymusicempire@gmail.com.com" className="btn btn-primary">Request Consultation →</a> */}
          </article>
        </Slide>
      </div>
    </PageFrame>
  );
}
