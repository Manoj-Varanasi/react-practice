import { useState } from "react";

const ShoppingCart = () => {
  const [item, setItem] = useState([]);
  const [itemName, setItemName] = useState("");
  const [price, setPrice] = useState(0);
  const addItem = () => {
    if (itemName === "" || price <= 0) return;
    setItem((prev) => [...prev, { itemName, price, count: 0 }]);
    setItemName("");
    setPrice(0);
  };
  const addItemToCart = (idx) => {
    const newItem = item.map((each, id) => {
      if (idx == id) {
        return { ...each, count: each.count + 1 };
      } else {
        return each;
      }
    });
    setItem(newItem);
  };
  const removeItemFromCart = (idx) => {
    const newItem = item.map((each, id) => {
      if (idx == id && each.count > 0) {
        return { ...each, count: each.count - 1 };
      } else {
        return each;
      }
    });
    setItem(newItem);
  };
  let total = 0;
  for (let each of item) {
    total += each.price * each.count;
  }
  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          addItem();
        }}
      >
        <input onChange={(e) => setItemName(e.target.value)} value={itemName} />
        <input
          onChange={(e) => setPrice(e.target.value)}
          value={price}
          type="number"
        />
        <button type="submit">Add Item</button>
      </form>
      {item.map((each, id) => (
        <div key={id}>
          <h4>{each.itemName}</h4>
          <h6>{each.price}</h6>
          <h7>{each.count}</h7>
          <button onClick={() => addItemToCart(id)}>+</button>
          <button onClick={() => removeItemFromCart(id)}>-</button>
        </div>
      ))}
      <h2>Total amount {total}</h2>
    </>
  );
};
export default ShoppingCart;
