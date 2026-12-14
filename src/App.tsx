import { useState } from "react";

type ItemType = {
  id: string;
  content: string;
};

function App() {
  const [text, setText] = useState<string>("");
  const [items, setItems] = useState<ItemType[]>([]);

  async function copyItem(content: string) {
    try {
      await navigator.clipboard.writeText(content);
      console.log("Copied");
    } catch (error) {
      console.log("Not copied", error);
    }
  }
  return (
    <>
      <textarea value={text} onChange={(e) => setText(e.target.value)} />

      <button
        type="button"
        onClick={() => {
          if (text.trim() !== "") {
            const newItem = { id: crypto.randomUUID(), content: text };
            setItems((prev) => [...prev, newItem]);
            setText("");
          }
        }}
      >
        Submit{" "}
      </button>

      {items.map((item) => (
        <div key={item.id}>
          <p>{item.content}</p>
          <button
            type="button"
            //onClick={() => navigator.clipboard.writeText(item.content)}
            onClick={() => copyItem(item.content)}
          >
            Copy
          </button>
          <button
            type="button"
            onClick={() =>
              setItems((prev) =>
                prev.filter((current) => current.id !== item.id),
              )
            }
          >
            Delete
          </button>
        </div>
      ))}
    </>
  );
}

export default App;
