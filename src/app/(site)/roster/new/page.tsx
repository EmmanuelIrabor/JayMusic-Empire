import type { Metadata } from "next";
import { EntryForm } from "@/components/admin/EntryForm";

export const metadata: Metadata = { title: "Add artist" };

const fields = [
  { name: "name", label: "Artist name" },
  { name: "code", label: "Catalog code", placeholder: "JME-017" },
  { name: "genre", label: "Genre and city" },
  { name: "bio", label: "Bio", multiline: true },
  { name: "tracks", label: "Tracks, one per line: title | 03:28", multiline: true },
];

export default function AddArtistPage() {
  return <EntryForm title="Add artist" meta="New roster entry" fields={fields} />;
}
