export default function Child({ sendDataToParent }) {
  const data = "Hello from Child!";

  return (
    <div>
      <h2>Child Component</h2>
      {/* When clicked, child sends data to parent */}
      <button onClick={() => sendDataToParent(data)}>
        Send Data to Parent
      </button>
    </div>
  );
}