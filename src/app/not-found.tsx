import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageIntro } from "@/components/layout/PageIntro";
import { ButtonLink } from "@/components/ui/Button";
import { LostVisual } from "@/components/visuals/PageVisuals";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteShell>
      <PageIntro
        label={<p className="label">PAGE NOT FOUND</p>}
        title="This page went off the map."
        accent="off the map."
        text="It may have moved, or the address may be wrong."
        art={<LostVisual />}
      >
        <ButtonLink href="/">Back to Home</ButtonLink>
        <ButtonLink href="/services" variant="light" arrow={false}>
          See All Services
        </ButtonLink>
      </PageIntro>
    </SiteShell>
  );
}
