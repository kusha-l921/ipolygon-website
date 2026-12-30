import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { SignIn } from "@/components/studio/SignIn";
import { StudioLoader } from "@/components/studio/StudioLoader";
import { authReady, isEditor } from "@/lib/studio/auth";
import { isPageKey } from "@/lib/studio/pages";

export const metadata: Metadata = { title: "Studio", robots: { index: false, follow: false } };

async function Studio({ searchParams }: { searchParams: PageProps<"/studio">["searchParams"] }) {
  await connection();
  if (!(await isEditor())) return <SignIn ready={authReady()} />;
  const { page } = await searchParams;
  return <StudioLoader first={isPageKey(page) ? page : "home"} />;
}

export default function StudioPage({ searchParams }: PageProps<"/studio">) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-cream" />}>
      <Studio searchParams={searchParams} />
    </Suspense>
  );
}
