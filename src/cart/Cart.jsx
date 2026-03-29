import CartItem from "./CartItem";
import "./cart.css";

export default function Cart({ cart, updateQuantity }) {
  return (
    <section className="cart">
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cart.map((item) => (
          <CartItem key={item.id} item={item} updateQuantity={updateQuantity} />
        ))
      )}
    </section>
  );
}
