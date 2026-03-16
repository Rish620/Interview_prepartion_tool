import React, { useState } from "react";
import './SortingPage.css';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const ArrayBars = ({ array }) => (
  <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: "200px", margin: "20px" }}>
    {array.map((val, idx) => (
      <div
        key={idx}
        style={{
          height: `${val * 3}px`,
          width: "20px",
          margin: "2px",
          background: "turquoise",
          borderRadius: "4px",
        }}
      ></div>
    ))}
  </div>
);

export default function SortingPage() {
  const [array, setArray] = useState([50, 30, 70, 10, 90, 40, 20, 60]);
  const [runtime, setRuntime] = useState(null);

  const generateArray = () => {
    const arr = Array.from({ length: 15 }, () => Math.floor(Math.random() * 100) + 10);
    setArray(arr);
    setRuntime(null);
  };

  // Utility to update runtime
  const updateRuntime = (name, start) => {
    let end = performance.now();
    setRuntime({ name, time: (end - start).toFixed(2) });
  };

  // ---------------- Bubble Sort ----------------
  const bubbleSort = async () => {
    let arr = [...array];
    let start = performance.now();
    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
          await sleep(50);
        }
      }
    }
    updateRuntime("Bubble Sort", start);
  };

  // ---------------- Selection Sort ----------------
  const selectionSort = async () => {
    let arr = [...array];
    let start = performance.now();
    for (let i = 0; i < arr.length; i++) {
      let minIndex = i;
      for (let j = i + 1; j < arr.length; j++) {
        if (arr[j] < arr[minIndex]) minIndex = j;
      }
      if (minIndex !== i) {
        [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
        setArray([...arr]);
        await sleep(50);
      }
    }
    updateRuntime("Selection Sort", start);
  };

  // ---------------- Insertion Sort ----------------
  const insertionSort = async () => {
    let arr = [...array];
    let start = performance.now();
    for (let i = 1; i < arr.length; i++) {
      let key = arr[i];
      let j = i - 1;
      while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j];
        j--;
        setArray([...arr]);
        await sleep(50);
      }
      arr[j + 1] = key;
      setArray([...arr]);
      await sleep(50);
    }
    updateRuntime("Insertion Sort", start);
  };

  // ---------------- Merge Sort ----------------
  const mergeSort = async () => {
    let arr = [...array];
    let start = performance.now();

    async function mergeSortHelper(arr) {
      if (arr.length <= 1) return arr;
      const mid = Math.floor(arr.length / 2);
      const left = await mergeSortHelper(arr.slice(0, mid));
      const right = await mergeSortHelper(arr.slice(mid));
      return merge(left, right);
    }

    function merge(left, right) {
      let result = [];
      let i = 0, j = 0;
      while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
          result.push(left[i]);
          i++;
        } else {
          result.push(right[j]);
          j++;
        }
      }
      return [...result, ...left.slice(i), ...right.slice(j)];
    }

    arr = await mergeSortHelper(arr);
    setArray([...arr]);
    updateRuntime("Merge Sort", start);
  };

  // ---------------- Quick Sort ----------------
  const quickSort = async () => {
    let arr = [...array];
    let start = performance.now();

    async function quickSortHelper(arr) {
      if (arr.length <= 1) return arr;
      const pivot = arr[arr.length - 1];
      const left = [];
      const right = [];
      for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] < pivot) left.push(arr[i]);
        else right.push(arr[i]);
      }
      return [...(await quickSortHelper(left)), pivot, ...(await quickSortHelper(right))];
    }

    arr = await quickSortHelper(arr);
    setArray([...arr]);
    updateRuntime("Quick Sort", start);
  };

  // ---------------- Heap Sort ----------------
  const heapSort = async () => {
    let arr = [...array];
    let start = performance.now();

    const heapify = async (n, i) => {
      let largest = i;
      let left = 2 * i + 1;
      let right = 2 * i + 2;

      if (left < n && arr[left] > arr[largest]) largest = left;
      if (right < n && arr[right] > arr[largest]) largest = right;

      if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        setArray([...arr]);
        await sleep(50);
        await heapify(n, largest);
      }
    };

    let n = arr.length;
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) await heapify(n, i);
    for (let i = n - 1; i > 0; i--) {
      [arr[0], arr[i]] = [arr[i], arr[0]];
      setArray([...arr]);
      await sleep(50);
      await heapify(i, 0);
    }

    updateRuntime("Heap Sort", start);
  };

  // ---------------- Counting Sort ----------------
  const countingSort = async () => {
    let arr = [...array];
    let start = performance.now();

    let max = Math.max(...arr);
    let count = Array(max + 1).fill(0);

    for (let i = 0; i < arr.length; i++) {
      count[arr[i]]++;
      await sleep(10);
    }

    let index = 0;
    for (let i = 0; i < count.length; i++) {
      while (count[i] > 0) {
        arr[index++] = i;
        count[i]--;
        setArray([...arr]);
        await sleep(30);
      }
    }

    updateRuntime("Counting Sort", start);
  };

  // ---------------- Radix Sort ----------------
  const radixSort = async () => {
    let arr = [...array];
    let start = performance.now();

    const getMax = (arr) => Math.max(...arr);

    const countingSortByDigit = async (arr, exp) => {
      let output = Array(arr.length).fill(0);
      let count = Array(10).fill(0);

      for (let i = 0; i < arr.length; i++) {
        let digit = Math.floor(arr[i] / exp) % 10;
        count[digit]++;
      }

      for (let i = 1; i < 10; i++) {
        count[i] += count[i - 1];
      }

      for (let i = arr.length - 1; i >= 0; i--) {
        let digit = Math.floor(arr[i] / exp) % 10;
        output[count[digit] - 1] = arr[i];
        count[digit]--;
      }

      for (let i = 0; i < arr.length; i++) {
        arr[i] = output[i];
        setArray([...arr]);
        await sleep(50);
      }
    };

    let max = getMax(arr);
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
      await countingSortByDigit(arr, exp);
    }

    updateRuntime("Radix Sort", start);
  };

  // ---------------- Shell Sort ----------------
  const shellSort = async () => {
    let arr = [...array];
    let start = performance.now();
    let n = arr.length;

    for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
      for (let i = gap; i < n; i++) {
        let temp = arr[i];
        let j;
        for (j = i; j >= gap && arr[j - gap] > temp; j -= gap) {
          arr[j] = arr[j - gap];
          setArray([...arr]);
          await sleep(50);
        }
        arr[j] = temp;
        setArray([...arr]);
        await sleep(50);
      }
    }

    updateRuntime("Shell Sort", start);
  };

  return (
    <div>
      <h1>Sorting Algorithms</h1>
      <button onClick={generateArray}>Generate New Array</button>
      <ArrayBars array={array} />

      {/* Sorting Buttons */}
      <div>
        <button onClick={bubbleSort}>Bubble Sort</button>
        <button onClick={selectionSort}>Selection Sort</button>
        <button onClick={insertionSort}>Insertion Sort</button>
        <button onClick={mergeSort}>Merge Sort</button>
        <button onClick={quickSort}>Quick Sort</button>
        <button onClick={heapSort}>Heap Sort</button>
        <button onClick={countingSort}>Counting Sort</button>
        <button onClick={radixSort}>Radix Sort</button>
        <button onClick={shellSort}>Shell Sort</button>
      </div>

      {/* Runtime Box at Top-Right */}
      {runtime && (
        <div style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          background: "#222",
          color: "white",
          padding: "10px 20px",
          borderRadius: "8px",
          boxShadow: "0px 4px 8px rgba(0,0,0,0.3)"
        }}>
          <h4>{runtime.name}</h4>
          <p>{runtime.time} ms</p>
        </div>
      )}
    </div>
  );
}
