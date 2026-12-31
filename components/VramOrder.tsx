"use client";

import { useEffect, useState } from "react";
import Board, { type BoardState } from "./Board";
import Result from "./Result";
import { CHIP_COUNT, GB_PER_CHIP, decide, type Outcome } from "@/lib/decide";
import { guessGpu, guessSystem, readRenderer, type Gpu, type System } from "@/lib/hardware";

const BOARD_STATE: Record<Outcome["kind"], BoardState> = {
  fault: "rejected",
  already: "installed",
  commands: "ready",
};

export default function VramOrder() {
  const [form, setForm] = useState({
    amount: 48,
    gpu: "unknown" as Gpu,
    system: "windows" as System,
    ram: "64",
  });
  const [outcome, setOutcome] = useState<Outcome | null>(null);

  // The page is built ahead of time, so the hardware is only known in the browser.
  useEffect(() => {
    setForm((old) => ({
      ...old,
      gpu: guessGpu(readRenderer()),
      system: guessSystem(navigator.userAgent),
    }));
  }, []);

  function change(part: Partial<typeof form>) {
    setForm({ ...form, ...part });
    setOutcome(null);
  }

  function download(order: typeof form) {
    setForm(order);
    setOutcome(decide({ ...order, ram: Number(order.ram) }));
  }

  return (
    <>
      <section className="hero">
        <div>
          <h1>Download free VRAM</h1>
          <p className="lead">Your GPU is out of memory again, and the next one up costs as much as a used car. Tell us how much VRAM you want and we&apos;ll send it over the internet, where memory comes from.</p>

          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              download(form);
            }}
          >
            <div className="field amount">
              <label htmlFor="amount">VRAM you want</label>
              <output htmlFor="amount">{`${form.amount} GB`}</output>
              <input
                type="range"
                id="amount"
                min={GB_PER_CHIP}
                max={GB_PER_CHIP * CHIP_COUNT}
                step={GB_PER_CHIP}
                value={form.amount}
                onChange={(event) => change({ amount: Number(event.target.value) })}
              />
            </div>
            <div className="field">
              <label htmlFor="gpu">Your graphics</label>
              <select id="gpu" value={form.gpu} onChange={(event) => change({ gpu: event.target.value as Gpu })}>
                <option value="apu">AMD Ryzen AI, built-in graphics</option>
                <option value="radeon">AMD Radeon, any other</option>
                <option value="nvidia">NVIDIA</option>
                <option value="intel">Intel</option>
                <option value="apple">Apple</option>
                <option value="unknown">No idea, it has a fan</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="system">Your system</label>
              <select id="system" value={form.system} onChange={(event) => change({ system: event.target.value as System })}>
                <option value="linux">Linux</option>
                <option value="windows">Windows</option>
                <option value="macos">macOS</option>
                <option value="other">Something else</option>
              </select>
            </div>
            {form.gpu === "apu" && form.system === "linux" && (
              <div className="field ram">
                <label htmlFor="ram">RAM in this computer, in GB</label>
                <input
                  type="number"
                  id="ram"
                  min={1}
                  max={1024}
                  inputMode="numeric"
                  value={form.ram}
                  onChange={(event) => change({ ram: event.target.value })}
                />
              </div>
            )}
            <button type="submit" className="download">Download VRAM</button>
          </form>
        </div>

        <Board amount={form.amount} state={outcome ? BOARD_STATE[outcome.kind] : "requested"} />
      </section>

      {outcome && <Result outcome={outcome} onShowLinux={() => download({ ...form, system: "linux" })} />}
    </>
  );
}
