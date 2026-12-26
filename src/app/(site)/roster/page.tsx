import type { Metadata } from "next";
import { RosterView } from "@/components/roster/RosterView";

export const metadata: Metadata = { title: "Roster" };

export default function RosterPage() {
  return <RosterView />;
}
