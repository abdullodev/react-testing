import { useState } from "react";

interface Props {
  initialCount: number;
}
const Counter = ({ initialCount }: Props) => {
  const [counter, setcounter] = useState(initialCount);

  const inc = () => setcounter((count) => count + 1);
  const dec = () => setcounter((count) => count - 1);
  const reset = () => setcounter(initialCount);

  return (
    <div>
      <h1 className="text-5xl">{counter}</h1>

      <div className="d-flex gap-4">
        <button
          onClick={inc}
          className="bg-primary border rounded-md p-4 text-base text-medium"
        >
          Increment
        </button>
        <button
          onClick={dec}
          className="bg-warning border rounded-md p-4 text-base text-medium"
        >
          Decrement
        </button>
        <button
          onClick={reset}
          className="bg-info border rounded-md p-4 text-base text-medium"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Counter;
