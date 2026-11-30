import { useState } from "react";

// A tiny test island. We will delete it later.
export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onWheelCapture={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}