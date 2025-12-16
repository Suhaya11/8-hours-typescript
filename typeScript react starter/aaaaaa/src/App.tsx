import { ContextProvider, initState } from "./context/CounterContext";
import Counter from "./Counter";

const App = () => {
  return (
    <>
      <ContextProvider
        count={initState.count}
        array={initState.array}
        user={initState.user}
        text={initState.text}
      >
        <Counter>{(num: number) => <>{num}</>}</Counter>
      </ContextProvider>
    </>
  );
};

export default App;
