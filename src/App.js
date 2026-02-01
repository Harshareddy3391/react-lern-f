import React, { useState } from "react";
import "./Ap.css";

const App = () => {
  const [count, setcount] = useState(10);

  const addition = () => {
    setcount(val => val + 2);
    setcount(val => val + 1);
  };


  const sub = () =>{
    setcount(su => su -1);
    setcount(su => su -2);
  };

  console.log(count);

  return (
    <div>
      <button onClick={addition}>+</button>
      <span>{setcount}</span>
      <button onClick={sub}>-</button>
    </div>
  );
};

export default App;
