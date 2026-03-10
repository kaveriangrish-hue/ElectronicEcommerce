import React, { useContext } from "react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../src/Component/Cart";   

const Navbar = () => {
  const navigate = useNavigate();

 
  const { cart } = useContext(CartContext);

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => navigate("/")}>
        MobileStore
      </div>

      <ul className="nav-links">
        <button onClick={() => navigate("/")}>Home</button>
        <button onClick={() => navigate("/Mobile")}>About</button>
        <button onClick={() => navigate("/Laptop")}>Contact</button>
      
      </ul>
      
        <button className="cart-btn" onClick={() => navigate("/Cart")} >
          🛒 Cart ({cart.length})
        </button>
    </nav>
  );
};

export default Navbar;