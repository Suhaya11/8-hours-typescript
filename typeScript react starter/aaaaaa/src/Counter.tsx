import { ReactNode } from "react";
import {
  useCounter,
  useCounterText,
  useDispatches,
} from "./context/CounterContext";

type childrenType = {
  children: (num: number) => ReactNode;
};

const Counter = ({ children }: childrenType) => {
  const { count, increment, decrement } = useCounter();
  const { dispatchArray, dispatchUser } = useDispatches();
  const { text, handleInput } = useCounterText();

  return (
    <>
      <div>
        <>
          <h1>{children(count)}</h1>
          <div>
            <button onClick={increment}>+</button>
            <button onClick={decrement}>-</button>
            <h2 onClick={() => dispatchArray()}>show array</h2>
            <input type="text" onChange={handleInput} />
            <h1 onClick={dispatchUser} style={{ fontSize: "3rem" }}>
              {text}
            </h1>
          </div>
        </>
      </div>{" "}
    </>
  );
};

export default Counter;
