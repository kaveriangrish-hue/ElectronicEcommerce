import React from 'react';
import "../Style.css"

function Card({ image,title}) {
  return (
    <div className="card1">
      <img src={image} />
       <h3>{title}</h3>
      <button >Explore More</button>
    </div>
  );
}

export default Card;
