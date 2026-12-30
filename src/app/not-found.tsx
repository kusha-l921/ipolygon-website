import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/layout/PageHero";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteShell>
      <PageHero
        picture="lostHero"
        label="PAGE NOT FOUND"
        title="We can't find that page."
        text="It may have moved, or the address may be wrong."
      >
        <div className="mt-9">
          <ButtonLink href="/">Home</ButtonLink>
        </div>
      </PageHero>
    </SiteShell>
  );
}
