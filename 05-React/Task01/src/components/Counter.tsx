"use client";

import { useState } from "react";

type CounterProps = {
  label: string;
  initial?: number;
};

// Exemplo de Client Component: usa estado (useState) e eventos (onClick),
// recursos que só existem no navegador.
export default function Counter({ label, initial = 0 }: CounterProps) {
  const [count, setCount] = useState(initial);
  const color = count > 0 ? "text-emerald-600" : count < 0 ? "text-red-500" : "text-slate-400";

  return (
    <div className="mx-auto w-full max-w-xs rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className={`my-4 text-5xl font-bold tabular-nums ${color}`}>{count}</p>
      <div className="flex justify-center gap-3">
        <button type="button" aria-label="Diminuir" onClick={() => setCount((c) => c - 1)} className="btn-primary size-11 text-xl">
          −
        </button>
        <button type="button" aria-label="Zerar" disabled={count === initial} onClick={() => setCount(initial)} className="btn-secondary size-11 text-xl">
          ↺
        </button>
        <button type="button" aria-label="Aumentar" onClick={() => setCount((c) => c + 1)} className="btn-primary size-11 text-xl">
          +
        </button>
      </div>
    </div>
  );
}
