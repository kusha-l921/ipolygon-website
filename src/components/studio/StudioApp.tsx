"use client";

import "@puckeditor/core/no-external.css";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { Puck, createUsePuck, type Data } from "@puckeditor/core";
import { Logo } from "@/components/ui/Logo";
import { resolvePage, type PageData } from "@/lib/studio/pageData";
import { pageKeys, pages, type PageKey } from "@/lib/studio/pages";
import type { Theme } from "@/lib/studio/theme";
import { restoreDraftTheme, setDraftTheme, useDraftTheme } from "./draftTheme";
import { getPuckConfig } from "./editorConfig";
import { request } from "./request";
import { SignIn } from "./SignIn";
import { ThemePanel } from "./ThemePanel";
import { rememberEditor } from "./wasHere";

type Status = {
  changed: boolean;
  customised: boolean;
  canRollback: boolean;
  publishedAt: string | null;
  storageReady: boolean;
};
type Answer<T> = { data: T; status: Status };
type Open<T> = Answer<T> & { /** What is stored, to tell whether there is unsaved work. */ saved: string };
type Tab = "page" | "theme";
type Action = "draft" | "publish" | "rollback" | "reset";

const usePuck = createUsePuck();
const TabNow = createContext<Tab>("page");

/** Sits where Puck has its own Publish button. Colours need no block list, so the preview gets that room. */
function RoomForPreview() {
  const tab = useContext(TabNow);
  const dispatch = usePuck((s) => s.dispatch);
  useEffect(() => {
    const show = tab === "page";
    dispatch({ type: "setUi", ui: { leftSideBarVisible: show, rightSideBarVisible: show } });
  }, [tab, dispatch]);
  return null;
}
const overrides = { headerActions: () => <RoomForPreview /> };

/** Pages are compared as visitors would see them, so an empty field equals its default. */
const pageText = (key: PageKey, data: unknown) => JSON.stringify(resolvePage(key, data));
const time = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

const done: Record<Action, string> = {
  draft: "Draft saved. Visitors do not see it yet.",
  publish: "Published. It is live now.",
  rollback: "The earlier version is live again.",
  reset: "Back to the original design. It is live now.",
};
const ask: Partial<Record<Action, string>> = {
  rollback: "Put the version before this one back on the live site?",
  reset: "Put the original design back on the live site and clear the draft? You can undo this with Roll back.",
};

const small =
  "h-9 cursor-pointer rounded-full border border-navy/25 px-4 text-[13px] font-medium whitespace-nowrap hover:border-navy disabled:cursor-default disabled:opacity-40 disabled:hover:border-navy/25";

export default function StudioApp({ first }: { first: PageKey }) {
  const [pageKey, setPageKey] = useState(first);
  const [tab, setTab] = useState<Tab>("page");
  const [page, setPage] = useState<Open<PageData> | null>(null);
  const [look, setLook] = useState<Open<Theme> | null>(null);
  const [pageDirty, setPageDirty] = useState(false);
  /** Changes when the editor has to start again from stored content. */
  const [round, setRound] = useState(0);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ text: string; bad?: boolean } | null>(null);
  const [signedOut, setSignedOut] = useState(false);
  const live = useRef<unknown>(null);
  const theme = useDraftTheme();
  const themeDirty = look !== null && JSON.stringify(theme) !== look.saved;
  const dirty = tab === "page" ? pageDirty : themeDirty;
  const status = (tab === "page" ? page : look)?.status;
  const config = useMemo(() => getPuckConfig(pageKey), [pageKey]);

  const fail = useCallback((result: { status: number; error: string }) => {
    if (result.status === 401) setSignedOut(true);
    setNote({ text: result.error, bad: true });
  }, []);

  const showPage = useCallback((key: PageKey, answer: Answer<PageData>) => {
    live.current = answer.data;
    setPage({ ...answer, saved: pageText(key, answer.data) });
    setPageDirty(false);
    setRound((n) => n + 1);
  }, []);

  const showLook = useCallback((answer: Answer<Theme>) => {
    setLook({ ...answer, saved: JSON.stringify(answer.data) });
    setDraftTheme(answer.data);
  }, []);

  useEffect(() => {
    rememberEditor(true);
    restoreDraftTheme();
    request<Answer<Theme>>("/api/studio/theme").then((r) => (r.ok ? showLook(r.value) : fail(r)));
  }, [showLook, fail]);

  useEffect(() => {
    let current = true;
    request<Answer<PageData>>(`/api/studio/pages/${pageKey}`).then((r) => {
      if (!current) return;
      if (r.ok) showPage(pageKey, r.value);
      else fail(r);
    });
    window.history.replaceState(null, "", `/studio?page=${pageKey}`);
    return () => {
      current = false;
    };
  }, [pageKey, showPage, fail]);

  const unsaved = pageDirty || themeDirty;
  useEffect(() => {
    if (!unsaved) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [unsaved]);

  function openPage(key: PageKey) {
    if (key === pageKey) return;
    if (pageDirty && !window.confirm("Leave this page without saving your changes?")) return;
    setNote(null);
    setPage(null);
    setPageKey(key);
  }

  async function act(action: Action) {
    const question = ask[action];
    if (question && !window.confirm(question)) return;
    setBusy(true);
    setNote(null);

    const base = tab === "page" ? `/api/studio/pages/${pageKey}` : "/api/studio/theme";
    const send = (step: Action, body?: unknown) =>
      request<Answer<never>>(`${base}/${step}`, step === "draft" ? "PUT" : "POST", body);
    const sent = tab === "page" ? live.current : theme;
    const sentText = tab === "page" ? pageText(pageKey, sent) : JSON.stringify(sent);

    // Publishing sends whatever is on screen, so it saves first.
    let result = action === "draft" || (action === "publish" && dirty) ? await send("draft", { data: sent }) : null;
    if (action !== "draft" && (!result || result.ok)) result = await send(action);
    setBusy(false);
    if (!result) return;
    if (!result.ok) return fail(result);

    const { value } = result;
    setNote({ text: done[action] });
    const replaces = action === "rollback" || action === "reset";
    if (tab === "theme") {
      if (replaces) showLook(value);
      else setLook({ ...(value as Answer<Theme>), saved: sentText });
    } else if (replaces) showPage(pageKey, value);
    else {
      // The editor stays as it is, so the selected section and the undo steps survive a save.
      setPage({ ...(value as Answer<PageData>), saved: sentText });
      setPageDirty(pageText(pageKey, live.current) !== sentText);
    }
  }

  async function signOut() {
    if (unsaved && !window.confirm("Sign out without saving your changes?")) return;
    setPageDirty(false);
    const result = await request("/api/studio/auth/logout", "POST");
    if (!result.ok) return fail(result);
    rememberEditor(false);
    window.location.replace("/");
  }

  const say = note?.text
    ?? (dirty
      ? "You have unsaved changes."
      : status?.changed
        ? "Your saved draft is not live yet."
        : status?.customised && status.publishedAt
          ? `Live since ${time(status.publishedAt)}.`
          : status
            ? "Showing the original design."
            : "Opening...");

  return (
    <div className="flex h-dvh flex-col bg-white text-[#233140]">
      {signedOut && (
        <div role="dialog" aria-modal aria-label="Sign in again" className="fixed inset-0 z-[9999]">
          <SignIn
            ready
            onDone={() => {
              setSignedOut(false);
              setNote({ text: "You are signed in again. Your work is still here." });
              if (!page || !look) window.location.reload();
            }}
          />
        </div>
      )}

      <header className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-navy/15 px-4 py-2.5">
        <Logo tone="black" className="h-6" />
        <div role="tablist" aria-label="What to edit" className="flex rounded-full bg-navy/8 p-1">
          {(["page", "theme"] as const).map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => {
                setTab(t);
                setNote(null);
              }}
              className={`h-8 cursor-pointer rounded-full px-4 text-[13px] font-medium ${tab === t ? "bg-white shadow-sm" : "text-[#5b6875]"}`}
            >
              {t === "page" ? "Page" : "Colors & Theme"}
            </button>
          ))}
        </div>
        <nav aria-label="Pages" className="flex flex-wrap gap-1">
          {pageKeys.map((key) => (
            <button
              key={key}
              type="button"
              disabled={busy}
              aria-current={key === pageKey ? "page" : undefined}
              onClick={() => openPage(key)}
              className="h-8 cursor-pointer rounded-full px-3 text-[13px] font-medium hover:bg-navy/8 disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent aria-[current=page]:bg-[#ebf1ff] aria-[current=page]:text-[#0038e8]"
            >
              {pages[key].name}
            </button>
          ))}
        </nav>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <p role="status" className={`max-w-[44ch] text-[13px] ${note?.bad ? "text-red-700" : "text-[#5b6875]"}`}>
            {status && !status.storageReady
              ? "Studio storage not configured: connect Upstash Redis in Vercel Storage."
              : say}
          </p>
          <button type="button" disabled={busy || !status?.canRollback} onClick={() => act("rollback")} className={small}>
            Roll back
          </button>
          <button
            type="button"
            disabled={busy || !(status?.customised || status?.changed)}
            onClick={() => act("reset")}
            className={small}
          >
            Reset
          </button>
          <button type="button" disabled={busy || !dirty} onClick={() => act("draft")} className={small}>
            Save draft
          </button>
          <button
            type="button"
            disabled={busy || !(dirty || status?.changed)}
            onClick={() => act("publish")}
            className="h-9 cursor-pointer rounded-full bg-[#0038e8] px-5 text-[13px] font-medium whitespace-nowrap text-white hover:bg-[#0029b3] disabled:cursor-default disabled:opacity-40"
          >
            {tab === "page" ? "Publish page" : "Publish colours"}
          </button>
          <a href={pages[pageKey].path} target="_blank" className={`${small} inline-flex items-center`}>
            View site
          </a>
          <button type="button" onClick={signOut} className={small}>
            Exit Studio Mode
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <TabNow value={tab}>
        {tab === "theme" && <ThemePanel theme={theme} onChange={setDraftTheme} />}
        <div className="min-w-0 flex-1">
          {page ? (
            <Puck
              key={round}
              config={config}
              data={page.data as Data}
              height="100%"
              headerTitle={pages[pageKey].name}
              overrides={overrides}
              onChange={(data) => {
                live.current = data;
                setPageDirty(pageText(pageKey, data) !== page.saved);
                setNote(null);
              }}
            />
          ) : (
            <p className="grid h-full place-items-center text-[#5b6875]">{note?.bad ? note.text : "Opening the page..."}</p>
          )}
        </div>
        </TabNow>
      </div>
    </div>
  );
}
