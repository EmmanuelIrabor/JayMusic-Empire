import Image from "next/image";
import { TrackList } from "@/components/ui/TrackList";
import type { artists } from "@/lib/content";

export function ArtistCard({ artist }: Readonly<{ artist: (typeof artists)[number] }>) {
  return (
    <article className="flex flex-col gap-3 lg:border lg:border-line lg:bg-panel lg:p-8">
      <Image src={artist.image} alt={artist.name} className="aspect-[4/5] w-full border border-line object-cover lg:aspect-[4/3]" />
      <div className="flex items-end justify-between">
        <h2 className="type-display-md uppercase text-action">{artist.name}</h2>
        <span className="label">{artist.code}</span>
      </div>
      <p className="label">{artist.genre}</p>
      <p className="type-body-md text-muted">{artist.bio}</p>
      {/* <TrackList tracks={artist.tracks} /> */}
      <a href={artist.preview} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
        Preview
      </a>
    </article>
  );
}
