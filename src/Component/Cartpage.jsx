import { useContext } from "react";
import { useState } from "react";
import { CartContext } from "../Component/Cart";

import "../Cartpage.css";

function CartPage() {
  const { cart, removeFromCart, subTotal, totalAmount, totalSaved } = useContext(CartContext);

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    street: "",
    city: "",
    pincode: ""
  });

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleOrder = () => {
    if (!address.name || !address.phone || !address.street || !address.city || !address.pincode) {
      alert("Please fill delivery address");
      return;
    }

    alert("Order placed successfully!");
    console.log("Address:", address);
  };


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

          <div className="address-form">
            <h3>Delivery Address</h3>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              onChange={handleChange}
            />

            <input
              type="text"
              name="street"
              placeholder="Street Address"
              onChange={handleChange}
            />

            <input
              type="text"
              name="city"
              placeholder="City"
              onChange={handleChange}
            />

            <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              onChange={handleChange}
            />

            <button onClick={handleOrder}>Place Order</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;