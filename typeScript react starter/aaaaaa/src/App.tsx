import Counter from "./Counter";

const App = () => {
  return (
    <>
      <Counter>{(num: number) => <>{num}</>}</Counter>
    </>
  );
};

export default App;
