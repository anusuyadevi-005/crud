import React, { useState } from "react";

function App() {
  const [items, setItems] = useState([]);   // store list items
  const [text, setText] = useState("");     // store input text
  const [editIndex, setEditIndex] = useState(-1); // to check edit mode

  function addItem() {
    if (text === "") return;

    // If editing → update
    if (editIndex !== -1) {
      const newItems = [...items];
      newItems[editIndex] = text;
      setItems(newItems);
      setEditIndex(-1);
    } else {
      // Add new
      setItems([...items, text]);
    }

    setText(""); // clear input box
  }

  function editItem(index) {
    setText(items[index]);  // show old value
    setEditIndex(index);    // mark which one to edit
  }

  function deleteItem(index) {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
  }

  return (
    <div style={{ padding: 20 }}>
      <h3>Simple CRUD</h3>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter text"
      />
      <button onClick={addItem}>
        {editIndex === -1 ? "Add" : "Update"}
      </button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}{" "}
            <button onClick={() => editItem(index)}>Edit</button>{" "}
            <button onClick={() => deleteItem(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;