import { useState } from "react";
import CounterDisplay from "./CounterDisplay";

function Counter() {
  const [counter, setCounter] = useState(0);
  return (
    <div>
      <CounterDisplay count={counter} />
      <button onClick={() => setCounter(counter + 1)}>INCREMENT</button>
    </div>
  );
}

export default Counter;
