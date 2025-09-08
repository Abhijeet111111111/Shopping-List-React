import { useState } from "react";
import ShoppingListForm from "./ShoppingListForm";
export default function ShoppingList() {
  const [list, setList] = useState([]);
  const renderNewList = (data) => {
    // console.log(data)
    data.isCompleted = false;
    setList((oldList) => {
      return [...oldList, data];
    });
  };
  const strike = (idx) => {
    const newList = list.map((d, i) => {
      if (i === idx) {
        d.isCompleted = !d.isCompleted;
      }
      return d;
    });
    setList(newList);
  };

  const clearList = () => {
    // message to get items
    const main = document.querySelector("#main");
    let p = document.createElement("p");
    p.textContent = "Get All Items First";

    const f = list.every((e) => {
      return e.isCompleted === true;
    });
    if (f) {
      // to remove the message
      const p = document.querySelectorAll("p");
      if (p) {
        console.log(p);
        p.forEach((e) => {
          main.removeChild(e);
        });
      }

      setList([]);
    } else {
      //prepending messagae
      main.prepend(p);
    }
  };

  return (
    <div id="main">
      <h1>Shopping List</h1>
      <ul>
        {list.map((e, i) => {
          if (e) {
            return (
              <li
                style={{ textDecoration: e.isCompleted ? "line-through" : "" }}
                onClick={() => strike(i)}
                key={i}
              >
                {e.name} - {e.quantity}
              </li>
            );
          }
        })}
      </ul>
      <ShoppingListForm renderNewList={renderNewList} />
      <button onClick={clearList}>Reset</button>
    </div>
  );
}
