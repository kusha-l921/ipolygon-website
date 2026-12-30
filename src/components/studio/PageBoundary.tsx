"use client";

import { Component, type ReactNode } from "react";

/** If an edited page ever fails in the browser, visitors see the built-in page instead of an error. */
export class PageBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error("Studio: the edited page could not be shown, so the built-in page is used.", error);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
