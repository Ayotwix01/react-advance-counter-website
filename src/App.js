import { useState } from "react";

export default function App() {
  return (
    <div className="app">
      <Counter />
    </div>
  );
}

function Counter() {
  const [step, setStep] = useState(1);
  const [count, setCount] = useState(0);
  function Reset() {
    setStep(1);
    setCount(0);
  }
  // const handlePrevious = () => {
  //   if (step > 1) {
  //     setStep((s) => s - 1);
  //   }
  // };
  // const handleNext = () => {
  //   setStep((s) => s + 1);
  // };
  const myDate = new Date();
  myDate.setDate(myDate.getDate() + count);

  return (
    <div>
      <div>
        <input
          type="range"
          min="1"
          max="10"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
        />
        <span>{step}</span>
      </div>
      <div>
        <button
          style={{ width: 30, height: 39 }}
          onClick={() => setCount((c) => c - step)}
        >
          -
        </button>
        <input
          style={{ width: 200, height: 29 }}
          type="text"
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
        />
        <button
          style={{ width: 30, height: 39 }}
          onClick={() => setCount((c) => c + step)}
        >
          +
        </button>
      </div>
      <p>
        {count} days from today is {myDate.toDateString()}
      </p>
      {step !== 1 || count !== 0 ? (
        <button
          style={{
            backgroundColor: "red",
            width: 70,
            height: 40,
            border: 0,
            borderRadius: 10,
            fontWeight: "bold",
          }}
          onClick={Reset}
        >
          RESET
        </button>
      ) : null}
    </div>
  );
}
