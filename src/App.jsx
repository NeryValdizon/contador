import { useState } from "react";

function Contador() {
  const [num, setNum] = useState(0);

  const incrementar = () => {
    if (num < 25) setNum(num + 1);
  };

  const decrementar = () => {
    if (num > -25) setNum(num - 1);
  };

  return (
    <div className="contador">
      <h2>Contador</h2>
      <p>{num}</p>
      <button className="in" onClick={incrementar}>Incrementar</button>
      <button className="des" onClick={decrementar}>Decrementar</button>
    </div>
  );
}

export default function App() {
  return (
    <div className="app">
      <h1>Nery Ottoniel Valdizon Chiquin - 000160668</h1>
      <Contador />
    </div>
  );
}
