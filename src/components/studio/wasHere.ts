/*
 * A note in this browser that an editor has used the studio here. It opens nothing: it only decides whether the
 * page asks the server "am I signed in?". Everybody else never asks, and never downloads the pill.
 */
const NOTE = "ipolygon-studio-used";

export function rememberEditor(yes: boolean) {
  try {
    if (yes) localStorage.setItem(NOTE, "yes");
    else localStorage.removeItem(NOTE);
  } catch {
    // Without storage there is simply no pill. The studio itself works.
  }
}

export function editorWasHere() {
  try {
    return localStorage.getItem(NOTE) !== null;
  } catch {
    return false;
  }
}
