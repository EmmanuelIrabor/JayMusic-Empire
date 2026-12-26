import { Navbar } from "./Navbar";
import { SiteFooter } from "./SiteFooter";

export function SiteShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col px-6 lg:px-8">{children}</main>
      <SiteFooter />
    </div>
  );
}
