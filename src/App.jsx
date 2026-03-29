import { useState } from "react";
import PLANTS from "./data";
import PlantGrid from "./plants/PlantGrid";
import Cart from "./cart/Cart";
import "./index.css";

export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(plant) {
    const existing = cart.find((item) => item.id === plant.id);
    if (existing) {
      setCart(cart.map((item) =>
        item.id === plant.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...plant, quantity: 1 }]);
    }
  }

  function updateQuantity(plant, delta) {
    const updated = cart
      .map((item) =>
        item.id === plant.id ? { ...item, quantity: item.quantity + delta } : item
      )
      .filter((item) => item.quantity > 0);
    setCart(updated);
  }

  return (
    <>
    <h1>Proper Plants</h1>
      <main>
        <PlantGrid plants={PLANTS} addToCart={addToCart} />
        <Cart cart={cart} updateQuantity={updateQuantity} />
      </main>
    </>
  );
}
