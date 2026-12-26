import Image from "next/image";
import logo from "../../public/brand/logo.png";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { site } from "@/lib/site";

export default function SplashPage() {
  return (
    <div className="grid min-h-dvh grid-rows-[auto_1fr_auto]">
      <header className="label mx-6 flex justify-between border-b border-line py-6 lg:mx-0 lg:px-8">
        <p>
          <span className="hidden lg:inline">[ Independent recordings · </span>Est. {site.year}<span className="hidden lg:inline"> ]</span>
        </p>
        <p className="lg:hidden">{site.nowSpinning.code.replace("-", " — ")}</p>
        <p className="hidden lg:block">{site.cities.join(" · ")}</p>
      </header>
      <main className="spotlight flex flex-col items-center justify-center gap-6 px-6 text-center">
        <h1 className="w-full max-w-74 lg:max-w-lg">
          <Image src={logo} alt={site.name} priority sizes="(min-width: 1024px) 512px, 296px" className="w-full" />
        </h1>
        <hr className="mt-2 w-48 border-line lg:w-md" />
        <p className="label">The sound of permanence</p>
        <ButtonLink href="/home" className="w-full max-w-65 lg:w-auto">
          Enter Empire <span className="nudge">→</span>
        </ButtonLink>
      </main>
      <footer className="label mx-6 flex justify-between border-t border-line py-4 lg:mx-0 lg:px-8">
        <p className="lg:hidden">London · Lagos · LA</p>
        <p className="hidden lg:block">JME — Monograph Edition</p>
        <p>
          <span className="normal-case lg:uppercase">{site.handle}</span>
          <span className="hidden lg:inline"> · © {site.year}</span>
        </p>
      </footer>
    </div>
  );
}
