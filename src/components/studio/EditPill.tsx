"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Pencil, X } from "lucide-react";
import { pageKeys, pages } from "@/lib/studio/pages";
import { request } from "./request";
import { rememberEditor } from "./wasHere";

/**
 * Shown only after the server confirms the sign-in. It keeps to the bottom right corner, far from the header, and
 * lies under the full-screen menu. On small screens it shrinks to two icons, clear of the card steps in the middle.
 */
export default function EditPill() {
  const pathname = usePathname();
  const [signedIn, setSignedIn] = useState(false);
  const key = pageKeys.find((k) => pages[k].path === pathname);

  useEffect(() => {
    request<{ authenticated: boolean }>("/api/studio/auth/session").then((r) => {
      if (!r.ok) return;
      setSignedIn(r.value.authenticated);
      if (!r.value.authenticated) rememberEditor(false);
    });
  }, []);

  async function leave() {
    const result = await request("/api/studio/auth/logout", "POST");
    if (!result.ok) return;
    rememberEditor(false);
    setSignedIn(false);
  }

  if (!signedIn || !key) return null;
  const part = "flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 transition-colors hover:bg-white/10 md:px-4";
  return (
    <div
      id="studio-pill"
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 on-dark max-[359px]:bottom-16 flex overflow-hidden rounded-full border border-white/15 bg-navy-deep/92 text-[13px] font-medium text-ivory shadow-lg print:hidden"
    >
      <a href={`/studio?page=${key}`} aria-label="Edit This Page" title="Edit This Page" className={part}>
        <Pencil aria-hidden size={15} />
        <span className="max-md:hidden">Edit This Page</span>
      </a>
      <button
        type="button"
        onClick={leave}
        aria-label="Exit Studio Mode"
        title="Exit Studio Mode"
        className={`${part} border-l border-white/15 text-ivory/75`}
      >
        <X aria-hidden size={15} className="md:hidden" />
        <span className="max-md:hidden">Exit Studio Mode</span>
      </button>
    </div>
  );
}
