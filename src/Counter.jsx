import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(5);

  return (
    <section className="panel counter">
      <h2>Counter</h2>
      <p className="count" aria-live="polite">{count}</p>
      <button type="button" onClick={() => setCount((current) => current + 1)}>
        Increment
      </button>
    </section>
  );
}
