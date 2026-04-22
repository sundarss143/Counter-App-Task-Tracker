import "./App.css";
import Counter from "./components/Counter";
import TaskTracker from "./components/TaskTracker";

function App() {
  return (
    <div className="container">
      <h1 className="title">Mini React Project</h1>

      <div className="card">
        <Counter />
      </div>

      <div className="card">
        <TaskTracker />
      </div>
    </div>
  );
}

export default App;