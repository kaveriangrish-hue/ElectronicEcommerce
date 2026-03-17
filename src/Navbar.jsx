import React, { useContext } from "react";
import "./Navbar.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../src/Component/Cart";   

const Navbar = () => {
  const navigate = useNavigate();

 
  const { cart } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="navbar">
      <div className="logo" onClick={() => navigate("/")}>
        MobileStore
      </div>

      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

       <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <button onClick={() => navigate("/")}>Home</button>
        <button onClick={() => navigate()}>About</button>
        <button onClick={() => navigate()}>Contact</button>

        <button className="cart-btn" onClick={() => navigate("/Cart")}>
          🛒 Cart ({cart.length})
        </button>
      </ul>
    </nav>
  );
};

export default Navbar;