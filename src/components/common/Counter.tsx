import { useState } from "react";

// A tiny test island. We will delete it later.
export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button
      className="rounded-full bg-rose px-5 py-2 font-medium text-cream hover:bg-rose/80"       
        onClick={() => setCount(count + 1)} >
      Clicked {count} times
    </button>
  );
}