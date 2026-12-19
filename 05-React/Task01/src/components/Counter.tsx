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

  return (
    <div className="inline-flex items-center gap-3 rounded-xl border bg-white p-3">
      <span>{label}</span>
      <button className="disabled:opacity-40 active:scale-95 size-9 rounded-lg bg-brand text-white hover:bg-brand/90" type="button" onClick={() => setCount((c) => c - 1)}>
        −
      </button>
      <span className="w-8 text-center font-mono text-lg tabular-nums">{count}</span>
      <button className="disabled:opacity-40 active:scale-95 size-9 rounded-lg bg-brand text-white hover:bg-brand/90" type="button" onClick={() => setCount((c) => c + 1)}>
        +
      </button>
    </div>
  );
}
