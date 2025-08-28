import { useState } from "react"
import { Button } from "react-bootstrap"
import "bootstrap/dist/css/bootstrap.min.css"

const groceryItems = ["Milk", "Bread", "Eggs"]

function App() {
  const [items, setItems] = useState(groceryItems);

  function markBought(index) {
    const boughtItems = [...items];
    if (boughtItems[index].startsWith("✓")) {
      return;
    } else {
      boughtItems[index] = "✓" + boughtItems[index]
    }
    setItems(boughtItems);
  }

  function resetList() {
    setItems(groceryItems);
  }

  return (
    <>
      <h1>Shopping List</h1>
      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}{" "}
            <Button variant="success" size="sm" onClick={() => markBought(index)}>Bought</Button>
          </li>
        ))}
      </ul>
      <Button onClick={resetList}>Reset</Button>
    </>
  );

}

export default App;
