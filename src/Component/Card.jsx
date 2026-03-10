import React from "react";
import "../Style.css"

function Card({ image, title, rupee,price, description,offer, onAddToCart }) {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <h3>{title}</h3>
      <h4><span>{rupee}</span> {price}</h4>
     
      {offer && <p className="offer">{offer}</p>}
      <p>{description}</p>
      <button onClick={onAddToCart}>Add to Cart</button>
    </div>
  );
}

export default Card;
