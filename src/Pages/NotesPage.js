import React from "react";

export default function NotesPage() {
  return (
    <div style={{ padding: "20px", textAlign: "left" }}>
      <h1>📚 Data Structures & Algorithms Notes</h1>
      
      <h2>Sorting Algorithms</h2>
      
      <h3>1. Bubble Sort</h3>
      <p>
        Repeatedly swaps adjacent elements if they are in the wrong order.
        <br />
        <b>Time Complexity:</b> O(n²) worst, O(n) best
      </p>
      <pre style={{ background: "#210a0a87", padding: "10px" }}>
{`function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}`}
      </pre>

      <h3>2. Selection Sort</h3>
      <p>
        Selects the minimum element and swaps with the first unsorted element.
        <br />
        <b>Time Complexity:</b> O(n²)
      </p>
      <pre style={{ background: "#210a0a87", padding: "10px" }}>
{`function selectionSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n; i++) {
    let minIndex = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIndex]) minIndex = j;
    }
    [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
  }
  return arr;
}`}
      </pre>

      <h3>3. Insertion Sort</h3>
      <p>
        Builds sorted array one item at a time by shifting elements.
        <br />
        <b>Time Complexity:</b> O(n²) worst, O(n) best
      </p>
      <pre style={{ background: "#210a0a87", padding: "10px" }}>
{`function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}`}
      </pre>

      <h3>4. Merge Sort</h3>
      <p>
        Divide and conquer algorithm. Splits array into halves and merges sorted halves.
        <br />
        <b>Time Complexity:</b> O(n log n)
      </p>
      <pre style={{ background: "#210a0a87", padding: "10px" }}>
{`function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  let result = [], i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return result.concat(left.slice(i)).concat(right.slice(j));
}`}
      </pre>

      <h3>5. Quick Sort</h3>
      <p>
        Picks a pivot and partitions array around it.
        <br />
        <b>Time Complexity:</b> O(n log n) average, O(n²) worst
      </p>
      <pre style={{ background: "#210a0a87", padding: "10px" }}>
{`function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[arr.length - 1];
  const left = [], right = [];
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < pivot) left.push(arr[i]);
    else right.push(arr[i]);
  }
  return [...quickSort(left), pivot, ...quickSort(right)];
}`}
      </pre>
    </div>
  );
}
