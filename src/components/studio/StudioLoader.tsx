"use client";

import dynamic from "next/dynamic";
import type { PageKey } from "@/lib/studio/pages";

/** The editor is a separate download, fetched only here and only after signing in. */
const StudioApp = dynamic(() => import("./StudioApp"), {
  ssr: false,
  loading: () => <p className="grid h-dvh place-items-center bg-cream text-muted">Opening the studio...</p>,
});

export const StudioLoader = ({ first }: { first: PageKey }) => <StudioApp first={first} />;
