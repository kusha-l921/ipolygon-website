import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { StudioDoor } from "@/components/studio/StudioDoor";

/** Everything around a public page. The studio does without it. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <LenisProvider>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-full bg-paper px-5 py-2.5 font-medium text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <StudioDoor />
      <Navbar />
      <main id="main">{children}</main>
      <Footer />
    </LenisProvider>
  );
}
