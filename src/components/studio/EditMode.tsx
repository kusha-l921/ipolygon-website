"use client";

import { createContext, useContext, type ReactNode } from "react";

const EditMode = createContext(false);

/** True only inside the studio, where every section stands still and fully visible. */
export const useEditMode = () => useContext(EditMode);

/**
 * Wraps each section inside the studio, and is never used on the public site. The section stands still, and
 * everything in it is inert, so a click selects the section and never follows a link or sends a form.
 */
export function EditFrame({ children }: { children: ReactNode }) {
  return (
    <EditMode value={true}>
      <div data-editing inert>
        {children}
      </div>
    </EditMode>
  );
}
