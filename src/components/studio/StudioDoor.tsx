"use client";

import dynamic from "next/dynamic";
import { useEffect, useSyncExternalStore } from "react";
import { editorWasHere } from "./wasHere";

const EditPill = dynamic(() => import("./EditPill"), { ssr: false });

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

/**
 * The studio's only trace on public pages. Ctrl or Cmd + Shift + E opens it, which still asks for the passcode,
 * and signed-in editors get a pill that opens the page they are on.
 */
export function StudioDoor() {
  const mayBeEditor = useSyncExternalStore(subscribe, editorWasHere, () => false);

  useEffect(() => {
    const open = (e: KeyboardEvent) => {
      if (!e.shiftKey || !(e.ctrlKey || e.metaKey) || e.code !== "KeyE") return;
      e.preventDefault();
      window.location.assign(new URL("/studio", window.location.origin));
    };
    window.addEventListener("keydown", open);
    return () => window.removeEventListener("keydown", open);
  }, []);

  return mayBeEditor ? <EditPill /> : null;
}
