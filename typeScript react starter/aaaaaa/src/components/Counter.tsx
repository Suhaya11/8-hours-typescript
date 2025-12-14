import { ReactNode } from "react";

type counterProps = {
  setCount: React.Dispatch<React.SetStateAction<number>>;
  children: ReactNode;
};
const Counter = ({ setCount, children }: counterProps) => {
  return (
    <div>
      <h1>{children}</h1>
      <div>
        <button onClick={() => setCount((prev) => prev + 1)}>+</button>
      </div>
      <div>
        <button onClick={() => setCount((prev) => prev - 1)}>-</button>
      </div>
    </div>
  );
};

export default Counter;
