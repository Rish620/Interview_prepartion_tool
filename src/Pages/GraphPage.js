import React, { useState } from "react";

const rows = 10;
const cols = 15;

export default function GraphPage() {
  const [grid, setGrid] = useState([]);
  const [startNode, setStartNode] = useState(null);
  const [endNode, setEndNode] = useState(null);
  const [results, setResults] = useState({}); // store results
  const [bestAlgo, setBestAlgo] = useState(null);

  const generateGrid = () => {
    let newGrid = [];
    for (let r = 0; r < rows; r++) {
      let row = [];
      for (let c = 0; c < cols; c++) {
        row.push({
          r,
          c,
          isStart: false,
          isEnd: false,
          visited: false,
          prev: null,
          isPath: false,
        });
      }
      newGrid.push(row);
    }
    setGrid(newGrid);
    setStartNode(null);
    setEndNode(null);
    setResults({});
    setBestAlgo(null);
  };

  const handleCellClick = (r, c) => {
    let newGrid = [...grid];
    if (!startNode) {
      newGrid[r][c].isStart = true;
      setStartNode(newGrid[r][c]);
    } else if (!endNode) {
      newGrid[r][c].isEnd = true;
      setEndNode(newGrid[r][c]);
    }
    setGrid(newGrid);
  };

  const getNeighbors = (node, grid) => {
    let dirs = [
      [0, 1],
      [1, 0],
      [-1, 0],
      [0, -1],
    ];
    let neighbors = [];
    for (let [dr, dc] of dirs) {
      let r = node.r + dr,
        c = node.c + dc;
      if (r >= 0 && r < rows && c >= 0 && c < cols) {
        neighbors.push(grid[r][c]);
      }
    }
    return neighbors;
  };

  // BFS
  const bfs = async () => {
    if (!startNode || !endNode) return alert("Set start and end nodes!");
    let startTime = performance.now();

    let newGrid = grid.map(row => row.map(cell => ({ ...cell, visited: false, prev: null, isPath: false })));
    let queue = [newGrid[startNode.r][startNode.c]];
    let visited = new Set();

    while (queue.length) {
      let node = queue.shift();
      if (visited.has(node)) continue;
      visited.add(node);

      if (node !== startNode && node !== endNode) {
        newGrid[node.r][node.c].visited = true;
        setGrid([...newGrid]);
        await new Promise((res) => setTimeout(res, 20));
      }
      if (node.r === endNode.r && node.c === endNode.c) break;

      for (let neighbor of getNeighbors(node, newGrid)) {
        if (!visited.has(neighbor)) {
          neighbor.prev = node;
          queue.push(neighbor);
        }
      }
    }

    let endTime = performance.now();
    drawPath(newGrid, newGrid[endNode.r][endNode.c], "BFS", startTime, endTime);
  };

  // DFS
  const dfs = async () => {
    if (!startNode || !endNode) return alert("Set start and end nodes!");
    let startTime = performance.now();

    let newGrid = grid.map(row => row.map(cell => ({ ...cell, visited: false, prev: null, isPath: false })));
    let visited = new Set();
    let found = false;

    const dfsHelper = async (node) => {
      if (!node || found) return;
      visited.add(node);

      if (node !== startNode && node !== endNode) {
        newGrid[node.r][node.c].visited = true;
        setGrid([...newGrid]);
        await new Promise((res) => setTimeout(res, 20));
      }

      if (node.r === endNode.r && node.c === endNode.c) {
        found = true;
        return;
      }

      for (let neighbor of getNeighbors(node, newGrid)) {
        if (!visited.has(neighbor)) {
          neighbor.prev = node;
          await dfsHelper(neighbor);
        }
      }
    };

    await dfsHelper(newGrid[startNode.r][startNode.c]);
    let endTime = performance.now();
    drawPath(newGrid, newGrid[endNode.r][endNode.c], "DFS", startTime, endTime);
  };

  // Dijkstra
  const dijkstra = async () => {
    if (!startNode || !endNode) return alert("Set start and end nodes!");
    let startTime = performance.now();

    let newGrid = grid.map(row => row.map(cell => ({ ...cell, dist: Infinity, visited: false, prev: null, isPath: false })));
    newGrid[startNode.r][startNode.c].dist = 0;
    let unvisited = newGrid.flat();

    while (unvisited.length) {
      unvisited.sort((a, b) => a.dist - b.dist);
      let current = unvisited.shift();
      if (current.dist === Infinity) break;

      if (current !== newGrid[startNode.r][startNode.c] && current !== newGrid[endNode.r][endNode.c]) {
        current.visited = true;
        setGrid([...newGrid]);
        await new Promise((res) => setTimeout(res, 20));
      }
      if (current.r === endNode.r && current.c === endNode.c) break;

      for (let neighbor of getNeighbors(current, newGrid)) {
        let newDist = current.dist + 1;
        if (newDist < neighbor.dist) {
          neighbor.dist = newDist;
          neighbor.prev = current;
        }
      }
    }

    let endTime = performance.now();
    drawPath(newGrid, newGrid[endNode.r][endNode.c], "Dijkstra", startTime, endTime);
  };

  // Path drawing + results
  const drawPath = (grid, endNode, algoName, startTime, endTime) => {
    let path = [];
    let curr = endNode;
    while (curr && curr.prev) {
      path.push(curr);
      curr = curr.prev;
    }

    for (let node of path) {
      if (!node.isEnd && !node.isStart) {
        node.isPath = true;
      }
    }
    setGrid([...grid]);

    // Save results
    let pathLength = path.length;
    let timeTaken = (endTime - startTime).toFixed(2);

    setResults((prev) => {
      let updated = { ...prev, [algoName]: { length: pathLength, time: timeTaken } };
      // Best = shortest path length
      let best = Object.entries(updated).sort((a, b) => a[1].length - b[1].length)[0];
      if (best) setBestAlgo(best[0]);
      return updated;
    });
  };

  return (
    <div style={{ position: "relative" }}>
      <h1>Graph Algorithms</h1>
      <button onClick={generateGrid}>Generate Grid</button>
      <button onClick={bfs}>Run BFS</button>
      <button onClick={dijkstra}>Run Dijkstra</button>
      <button onClick={dfs}>Run DFS</button>

      {/* Algorithm Comparison Box */}
      {Object.keys(results).length > 0 && (
        <div
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            padding: "10px",
            background: "#222",
            color: "white",
            borderRadius: "8px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
            minWidth: "220px",
          }}
        >
          <h3 style={{ margin: "0 0 8px 0", fontSize: "16px" }}>Results</h3>
          <table style={{ width: "100%", color: "white", fontSize: "14px" }}>
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>Algo</th>
                <th>Length</th>
                <th>Time (ms)</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(results).map(([algo, data]) => (
                <tr
                  key={algo}
                  style={{
                    fontWeight: algo === bestAlgo ? "bold" : "normal",
                    color: algo === bestAlgo ? "gold" : "white",
                  }}
                >
                  <td>{algo}</td>
                  <td>{data.length}</td>
                  <td>{data.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ marginTop: "8px", fontSize: "13px" }}>
            Best: <span style={{ color: "gold" }}>{bestAlgo}</span>
          </p>
        </div>
      )}
      

      <div
  style={{
    display: "flex",
    justifyContent: "center",  // centers horizontally
    alignItems: "center",      // centers vertically (if parent has height)
    marginTop: "20px",
  }}
>
  <div
    style={{
      display: "grid",
      gridTemplateColumns: `repeat(${cols}, 25px)`,
      gap: "0px",
    }}
  >
    {grid.map((row, rIdx) =>
      row.map((cell, cIdx) => (
        <div
          key={`${rIdx}-${cIdx}`}
          onClick={() => handleCellClick(cell.r, cell.c)}
          style={{
            width: 25,
            height: 25,
            border: "1px solid #999",
            backgroundColor: cell.isStart
              ? "green"
              : cell.isEnd
              ? "red"
              : cell.isPath
              ? "gold"
              : cell.visited
              ? "lightblue"
              : "white",
          }}
        ></div>
      ))
    )}
  </div>
</div>

    </div>
  );
}
