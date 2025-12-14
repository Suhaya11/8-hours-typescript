import Header from "./components/Header";
import Section from "./components/Section";
import "./App.css";
import Counter from "./components/Counter";
import { useState } from "react";
import List from "./components/List";

function App() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <Header title="My header" />
      <Section title="Modified second titile">the section text</Section>
      <Counter setCount={setCount}> {count}</Counter>
      <List
        items={["Phone 📱", "computer 💻", "mouse 🖱", "keyboard ⌨"]}
        render={(item) => <span className="brown">{item}</span>}
      ></List>
    </div>
  );
}

export default App;
