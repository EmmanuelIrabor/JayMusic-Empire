"use client";

import { useState } from "react";
import { PageFrame } from "@/components/ui/PageFrame";
import { Slide } from "@/components/ui/Slide";
import { SubNav } from "@/components/ui/SubNav";
import { CopyField } from "./CopyField";

const desks = [
  { city: "London", hours: "Mon–Fri 10–19 GMT", phone: "+44 20 7946 0821", address: "14 White Post Lane, Hackney Wick, London E9 5EP" },
  { city: "Lagos", hours: "", phone: "", address: "" },
  { city: "LA", hours: "", phone: "", address: "" },
];
const channels = [["A&R & demos", "ar"], ["Sync & licensing", "sync"], ["Press & bookings", "press"]];
const email = "hello@jaymusicempire.com";

export function ContactView() {
  const [active, setActive] = useState(0);
  const desk = desks[active];

  return (
    <PageFrame title="Direct desk" meta="Private inquiries · No forms" nav={<SubNav items={desks.map(({ city }) => city)} active={active} onSelect={setActive} />}>
      <div className="grid gap-4 lg:grid-cols-[2fr_3fr] lg:items-start lg:gap-8">
        <Slide index={active}>
          <div className="flex flex-col gap-3 border border-line bg-panel p-4 lg:p-8">
            <p className="label">{desk.city} desk {desk.hours && `· ${desk.hours}`}</p>
            <CopyField label="Email" value={email} />
            {desk.phone && <CopyField label="Phone" value={desk.phone} />}
            <p className="label">Studio address</p>
            <p className="type-body-md">{desk.address || "Details coming soon."}</p>
          </div>
        </Slide>
        <div className="flex flex-col gap-4">
          <h2 className="type-display-lg order-first uppercase text-action">Reach the Empire.</h2>
          <p className="type-body-lg hidden text-muted lg:block">No intake queues. Connect directly with our studio desks, A&R direction, or licensing team via email or telephone.</p>
          <ul className="border-t border-line">
            {channels.map(([label, user]) => (
              <li key={user} className="row label flex-wrap">
                <span>{label}</span>
                <a className="link-quiet !text-action" href={`mailto:${user}@jaymusicempire.com`}>{user}@jaymusicempire.com</a>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-2 gap-2 sm:flex">
            <a href={`mailto:${email}`} className="btn btn-primary">Email Desk</a>
            {desk.phone && <a href={`tel:${desk.phone.replaceAll(" ", "")}`} className="btn btn-secondary">Call Desk</a>}
          </div>
        </div>
      </div>
    </PageFrame>
  );
}
