import React from "react";
import "../src/Style.css"

function Card({ image, title, price,description }) { 
  return (
    
    <div className="card">
      <img src={image}  />
      <h3>{title}</h3>
      <h4>{price}</h4>
      <p>{description}</p>
      <button>Buy Now</button>
    </div>
  );
}

export default Card;
