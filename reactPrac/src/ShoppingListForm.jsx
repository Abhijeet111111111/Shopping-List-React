import { useState } from "react";
import ShoppingList from "./ShoppingList";

export default function ShoppingListForm({ renderNewList }) {
  const [formData, setFormData] = useState({ name: "", quantity: "" });

  const handleForm = (evt) => {
    const fieldName = evt.target.name;
    const newValue = evt.target.value;
    setFormData((oldData) => {
      return {
        ...oldData,
        [fieldName]: newValue,
      };
    });
  };
  const handleSubmit = (evt) => {
    renderNewList(formData);
    setFormData({ name: "", quantity: "" });
  };
  return (
    <>
      <div>
        <input
          type="text"
          name="name"
          placeholder="name"
          onChange={handleForm}
          value={formData.name}
        />
      </div>

      <div>
        <input
          type="number"
          name="quantity"
          placeholder="quantity"
          onChange={handleForm}
          value={formData.quantity}
        />
      </div>
      <div>
        <button onClick={handleSubmit}>Submit</button>
      </div>
    </>
  );
}
