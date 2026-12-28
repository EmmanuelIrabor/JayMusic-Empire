import type { Metadata } from "next";
import { EntryForm } from "@/components/admin/EntryForm";

export const metadata: Metadata = { title: "Add release" };

const fields = [
  { name: "title", label: "Title" },
  { name: "artist", label: "Artist" },
  { name: "code", label: "Catalog code", placeholder: "JME-017" },
  { name: "year", label: "Year", placeholder: "2023" },
  { name: "format", label: "Format", options: ["LP", "EP", "7\"", "12\""] },
  { name: "tracks", label: "Tracks, one per line: title | 03:28", multiline: true },
];

export default function AddReleasePage() {
  return <EntryForm title="Add release" meta="New catalog entry" fields={fields} />;
}
