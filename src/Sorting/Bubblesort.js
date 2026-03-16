import React, { useState } from "react";

const BubbleSort = () => {
  const [array, setArray] = useState([50, 30, 70, 10, 90]);
  const [time, setTime] = useState(null);

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  const bubbleSort = async () => {
    let arr = [...array];
    let bars = document.getElementsByClassName("bar");
    let start = performance.now();

    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        bars[j].style.background = "red";
        bars[j + 1].style.background = "red";
        await sleep(300);

        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
        }

        bars[j].style.background = "turquoise";
        bars[j + 1].style.background = "turquoise";
      }
    }

    let end = performance.now();
    setTime((end - start).toFixed(2));
  };

  return (
    <div>
      <h2>Bubble Sort</h2>
      <div style={{ display: "flex", justifyContent: "center" }}>
        {array.map((val, idx) => (
          <div
            key={idx}
            className="bar"
            style={{
              height: `${val * 3}px`,
              width: "20px",
              margin: "2px",
              background: "turquoise",
            }}
          ></div>
        ))}
      </div>
      <button onClick={bubbleSort}>Run Bubble Sort</button>
      {time && <p>Execution Time: {time} ms</p>}
    </div>
  );
};
<AlgorithmCard
  title="Bubble Sort"
  complexity="Best: O(n), Worst: O(n^2), Space: O(1)"
  pseudocode={`for i in range(0, n):\n  for j in range(0, n-i-1):\n    if arr[j] > arr[j+1]: swap`}
/>

export default BubbleSort;
