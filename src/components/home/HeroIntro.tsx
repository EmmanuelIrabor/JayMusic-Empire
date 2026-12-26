import { ButtonLink } from "@/components/ui/ButtonLink";

export function HeroIntro() {
  return (
    <div className="flex flex-col items-start gap-4 lg:gap-6">
      <p className="label">
        [ <span className="hidden lg:inline">Independent recordings · </span>Monograph house ]
      </p>
      <h1 className="type-display-lg uppercase text-action">
        The sound of <br />permanence.
      </h1>
      <p className="type-body-md max-w-xl text-muted lg:text-base lg:leading-6">
        An architectural music house shaping culture across London, Lagos, and Los Angeles.
        <span className="hidden lg:inline"> Curated vinyl pressings, live sessions, and enduring artist monographs.</span>
      </p>
      <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:gap-4">
        <ButtonLink href="/roster">Enter Roster <span className="nudge hidden lg:inline-block">→</span></ButtonLink>
        <ButtonLink href="/releases" variant="secondary"><span className="hidden lg:inline">View </span>Releases</ButtonLink>
      </div>
    </div>
  );
}
