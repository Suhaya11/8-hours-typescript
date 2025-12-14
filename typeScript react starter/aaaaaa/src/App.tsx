import { useCallback, useEffect, useMemo, useRef, useState } from "react";

interface users {
  name: string;
  id: number;
}
type fibFunc = (n: number) => number;
const fib: fibFunc = (n) => {
  if (n < 2) return n;
  return fib(n - 1) + fib(n - 2);
};
console.log(fib(6));
const App = () => {
  const [count, setCount] = useState(0);
  const [users, setUser] = useState<users | null>();

  useEffect(() => {
    setUser({ name: "sulaiman", id: 44 });
    console.log("mounting....");
    console.log(users);

    return () => console.log("unmounting.....");
  }, []);
  const letCount = useCallback(
    (direction: string) =>
      setCount((prev) => (direction == "+" ? prev + 1 : prev - 1)),
    []
  );
  const myNum = 40;
  const result = useMemo(() => fib(myNum), [myNum]);
  const inputRef = useRef<HTMLInputElement | null>(null);
  console.log(inputRef?.current);
  console.log(inputRef?.current?.value);

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => letCount("+")}>+</button>
      <button onClick={() => letCount("-")}>-</button>
      <div>fibonaci {result}</div>
      <input type="text" ref={inputRef} />
    </div>
  );
};

export default App;
