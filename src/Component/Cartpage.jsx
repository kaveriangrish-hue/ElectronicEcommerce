import { useContext } from "react";
import { CartContext } from "../Component/Cart";

import "../Cartpage.css";

function CartPage() {
  const { cart, removeFromCart, subTotal, totalAmount, totalSaved } = useContext(CartContext);

  return (
    <div className="cartSection">
      <h2>Cart Items</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <div className="cartItemsWrapper">
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <img src={item.image} alt={item.title} width="100" />
              <h3>{item.title}</h3>
              <p>{item.price}</p>
              <button onClick={() => removeFromCart(index)}>Remove</button>
            </div>
          ))}
          <div className="cart-summary">
            <h3>Price Details</h3>

            <p>Subtotal: ₹{subTotal}</p>

            <p style={{ color: "green" }}>
              Discount: -₹{totalSaved}
            </p>

            <hr />

            <h2>Total Amount: ₹{totalAmount}</h2>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;