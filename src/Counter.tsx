import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function updateCounter() {
    setCount(count + 1);
  }

  return (
    <>
      <div>{count}</div>
      <button onClick={updateCounter}>AddCount</button>
    </>
  );
}

export default function MyApp() {
  return (
    <>
      <Counter />
    </>
  );
}
