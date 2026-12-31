"use client";

import { useEffect, useRef } from "react";
import CommandBlock from "./CommandBlock";
import type { Outcome } from "@/lib/decide";

type Props = { outcome: Outcome; onShowLinux: () => void };

export default function Result({ outcome, onShowLinux }: Props) {
  const section = useRef<HTMLElement>(null);

  // Every download makes a new outcome, so this also runs when the text is the same.
  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.current?.focus({ preventScroll: true });
    section.current?.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "nearest" });
  }, [outcome]);

  return (
    <section id="result" ref={section} tabIndex={-1} className={outcome.kind === "fault" ? "fault" : undefined}>
      {outcome.kind === "commands" && <Commands amount={outcome.amount} />}
      {outcome.kind === "already" && (
        <>
          <h2>{outcome.title}</h2>
          <p>{outcome.text}</p>
        </>
      )}
      {outcome.kind === "fault" && (
        <>
          <h2>{outcome.title}</h2>
          <p className="code">{outcome.code}</p>
          <p>{outcome.joke}</p>
          <p>{outcome.truth}</p>
          {outcome.offerLinux && (
            <button type="button" onClick={onShowLinux}>Show me the Linux version</button>
          )}
        </>
      )}
    </section>
  );
}

function Commands({ amount }: { amount: number }) {
  return (
    <>
      <h2>{`Your ${amount} GB of VRAM is ready`}</h2>
      <p>These commands are real. They change a kernel memory setting using AMD&apos;s own tool, so read them before you run them. You need Linux 6.18.4 or newer, or a distribution with AMD&apos;s fixes included.</p>
      <ol>
        <li>
          Install AMD&apos;s tool. These lines are for Ubuntu and Debian.
          <CommandBlock>{"sudo apt install pipx\npipx ensurepath\npipx install amd-debug-tools"}</CommandBlock>
        </li>
        <li>
          Open a new terminal and raise the limit. RAM that your graphics use is not available to your programs.
          <CommandBlock>{`amd-ttm --set ${amount}`}</CommandBlock>
        </li>
        <li>
          Restart, then check that it arrived.
          <CommandBlock>amd-ttm</CommandBlock>
        </li>
      </ol>
      <p>Changed your mind? This returns the VRAM for a full refund of $0. Restart afterwards.</p>
      <CommandBlock>amd-ttm --clear</CommandBlock>
      <p>
        Source: <a href="https://rocm.docs.amd.com/en/develop/how-to/system-optimization/strixhalo.html" rel="noopener">AMD&apos;s guide for RDNA 3.5 graphics</a>
      </p>
    </>
  );
}
