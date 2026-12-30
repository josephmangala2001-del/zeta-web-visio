/// <reference types="react/canary" />
"use client";

import { ViewTransition, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/* Pages follow each other like the screens of the app: the next one pushes in from the right.
   Going back switches at once (React skips the animation there, so scroll restores properly).
   Styles: "Page transitions" in globals.css. Browsers without view transitions simply switch. */
export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition key={usePathname()} enter="page-push" exit="page-push" default="none">
      {children}
    </ViewTransition>
  );
}
