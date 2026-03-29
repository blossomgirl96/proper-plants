export default function CartItem({ item, updateQuantity }) {
  return (
    <div className="cart-item">
      <span>{item.image} {item.name}</span>
      <div className="cart-item-quantity">
        <button onClick={() => updateQuantity(item, -1)}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => updateQuantity(item, 1)}>+</button>
      </div>
    </div>
  );
}
