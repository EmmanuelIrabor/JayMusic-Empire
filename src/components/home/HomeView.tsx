import { CrestPanel } from "@/components/home/CrestPanel";
import { HeroIntro } from "@/components/home/HeroIntro";
import { QuickLinks } from "@/components/home/QuickLinks";
import { site } from "@/lib/site";

export function HomeView() {
  return (
    <div className="grid flex-1 content-start gap-12 py-6 lg:grid-cols-2 lg:content-stretch lg:gap-0 lg:border-x lg:border-line lg:py-0">
      <CrestPanel />
      <section className="flex flex-col justify-between gap-12 lg:p-8 lg:pt-14">
        <HeroIntro />
        <QuickLinks />
        <p className="label flex flex-wrap justify-between gap-2 border border-line px-4 py-3 lg:hidden">
          <span>New Release</span>
          <span className="text-action">{site.nowSpinning.title} By {site.nowSpinning.artist} · {site.nowSpinning.code}</span>
        </p>
      </section>
    </div>
  );
}
