const AlgorithmCard = ({ title, complexity, pseudocode }) => (
  <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
    <h3>{title}</h3>
    <p><b>Complexity:</b> {complexity}</p>
    <pre>{pseudocode}</pre>
  </div>
);

export default AlgorithmCard;
