import Image from "next/image";
import medallion from "../../../public/brand/medallion.png";
import { site } from "@/lib/site";

export function CrestPanel() {
  const { title, artist, code } = site.nowSpinning;

  return (
    <section className="flex flex-col border border-line bg-panel p-6 lg:border-y-0 lg:p-8">
      <div className="label flex justify-between">
        <span>Crest · JME-01</span>
        <span>Est. {site.year}</span>
      </div>
      <div className="spotlight grid flex-1 place-items-center py-8">
        <Image src={medallion} alt={`${site.name} medallion`} priority sizes="(min-width: 1024px) 260px, 160px" className="w-40 lg:w-64" />
      </div>
      <div className="hidden items-center gap-4 border-t border-line pt-4 lg:flex">
        <span className="disc size-12" aria-hidden />
        <div className="flex-1">
          <p className="label">Now spinning</p>
          <p className="type-title-md uppercase text-action">{title} · {artist}</p>
        </div>
        <span className="label">{code}</span>
      </div>
    </section>
  );
}
