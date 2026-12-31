import type { CSSProperties } from "react";
import { CHIP_COUNT, GB_PER_CHIP } from "@/lib/decide";

export type BoardState = "requested" | "rejected" | "installed" | "ready";

const chips = Array.from({ length: CHIP_COUNT }, (_, i) => {
  const along = 128 + (i % 4) * 88; // chip centre along its side
  const pad = 178 + (i % 4) * 54.7; // where its trace meets the package
  return {
    along,
    turn: `rotate(${Math.floor(i / 4) * 90} 260 260)`, // top, right, bottom, left
    trace: [-10, 0, 10].map((o) => `M${along + o} 80V112L${pad + o} 146V162`).join(""),
  };
});

export default function Board({ amount, state }: { amount: number; state: BoardState }) {
  const filled = state === "installed" || state === "ready";
  return (
    <svg
      id="board"
      className={filled ? "installed" : state === "rejected" ? "rejected" : undefined}
      viewBox="0 0 520 520"
      role="img"
      aria-label="A graphics chip surrounded by sixteen memory chips"
    >
      <g id="traces">
        {chips.map((chip, i) => <path key={i} d={chip.trace} transform={chip.turn} />)}
      </g>
      <rect x="160" y="160" width="200" height="200" rx="6" className="package" />
      <rect x="195" y="195" width="130" height="130" className="die" />
      <text x="260" y="256" className="die-text">{`${amount} GB`}</text>
      <text x="260" y="282" className="die-note">{state}</text>
      {chips.map((chip, i) => (
        <g
          key={i}
          className={i < amount / GB_PER_CHIP ? "chip wanted" : "chip"}
          transform={chip.turn}
          style={{ "--i": i } as CSSProperties}
        >
          <rect x={chip.along - 28} y="12" width="56" height="70" rx="3" />
        </g>
      ))}
    </svg>
  );
}
