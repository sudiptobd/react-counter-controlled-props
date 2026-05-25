
import Counter from "./Counter";

function App() {
  return (
    <div>
      <Counter initialValue={7} step={1} />
      <Counter initialValue={-15} step={3} />
      <Counter initialValue={10} step={5} />
      <Counter initialValue={48} step={8} />
    </div>
  );
}

export default App;

