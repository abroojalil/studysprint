"use client";

import { useState, type ReactNode } from "react";

type Props = { title: string; startOpen?: boolean; children: ReactNode };

export function Section({ title, startOpen = false, children }: Props) {
  // Read once, so adding the first card does not fold the form away.
  const [open] = useState(startOpen);

  return (
    <details open={open} className="panel">
      <summary className="cursor-pointer font-bold">{title}</summary>
      <div className="mt-4">{children}</div>
    </details>
  );
}
