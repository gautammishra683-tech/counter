import "./App.css"
import {useState} from "react"


function App() {
  const [count ,setCount] = useState(0)
  
  return (
    <div className="container">
      <h1>Counter App</h1>

      <div className="counter">
        <h2>{count}</h2>
      </div>

      <div className="buttons">
        <button className="decrement" onClick={() => setCount(count-1)}>-</button>
        <button className="reset" onClick={() => setCount(0)}>Reset</button>
        <button className="increment" onClick={() => setCount(count+1)}>+</button>
      </div>
    </div>
  );
}

export default App;
