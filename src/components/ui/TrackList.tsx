export function TrackList({ tracks }: Readonly<{ tracks: string[][] }>) {
   if (!tracks.length) return null;

  return (
    <ol className="border-t border-line">
      {tracks.map(([title, time], index) => (
        <li key={title} className="row label !normal-case">
          <span className="text-action">0{index + 1}. {title}</span>
          <span>{time}</span>
        </li>
      ))}
    </ol>
  );
}
