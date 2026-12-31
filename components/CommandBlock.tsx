"use client";

import { useRef, useState } from "react";

export default function CommandBlock({ children }: { children: string }) {
  const pre = useRef<HTMLPreElement>(null);
  const [label, setLabel] = useState("Copy");

  async function copy() {
    try {
      await navigator.clipboard.writeText(children);
      setLabel("Copied");
    } catch {
      // No clipboard access: select the text so Ctrl+C works.
      if (pre.current) getSelection()?.selectAllChildren(pre.current);
      setLabel("Selected");
    }
    setTimeout(() => setLabel("Copy"), 2000);
  }

  return (
    <div className="command">
      <pre ref={pre}>{children}</pre>
      <button type="button" onClick={copy}>{label}</button>
    </div>
  );
}
