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
    <div>
      <span>{label}</span>
      <button type="button" onClick={() => setCount((c) => c - 1)}>
        −
      </button>
      <span>{count}</span>
      <button type="button" onClick={() => setCount((c) => c + 1)}>
        +
      </button>
    </div>
  );
}
