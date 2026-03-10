import React, { useContext } from 'react';
import Card from './Card';
import { CartContext } from './Cart';

import Iphone1 from "/src/assets/Cover/Iphone1.png"
import Iphone2 from "/src/assets/Cover/Iphone2.png"
import Iphone3 from "/src/assets/Cover/Iphone3.png"
import Iphone4 from "/src/assets/Cover/Iphone4.png"
import Iphone5 from "/src/assets/Cover/Iphone5.png"

import Oneplus1 from "/src/assets/Cover/Oneplus1.png"
import Oneplus2 from "/src/assets/Cover/Oneplus2.png"
import Oneplus3 from "/src/assets/Cover/Oneplus3.png"
import Oneplus4 from "/src/assets/Cover/Oneplus4.png"
import Oneplus5 from "/src/assets/Cover/Oneplus5.png"

import Redmi1 from "/src/assets/Cover/Redmi1.png"
import Redmi2 from "/src/assets/Cover/Redmi2.png"
import Redmi3 from "/src/assets/Cover/Redmi3.png"
import Redmi4 from "/src/assets/Cover/Redmi4.png"
import Redmi5 from "/src/assets/Cover/Redmi5.png"

import Samsung1 from "/src/assets/Cover/Samsung1.png"
import Samsung2 from "/src/assets/Cover/Samsung2.png"
import Samsung3 from "/src/assets/Cover/Samsung3.png"
import Samsung4 from "/src/assets/Cover/Samsung4.png"
import Samsung5 from "/src/assets/Cover/Samsung5.png"



const Cover = () => {
   // ✅ Get addToCart from Global Context
    const { addToCart } = useContext(CartContext);

 const products = [
  {
    image: Iphone1,
    title: "IPhone 8 Plus",
    rupee: "₹555",
    price: "₹499",
    offer: "Save ₹56 (10%)",
    description: "Soft silicone back cover with anti-slip grip, protecting your phone from scratches and everyday drops."
  },
  {
    image: Iphone2,
    title: "IPhone 6 Plus",
    rupee: "₹470",
    price: "₹399",
    offer: "Save ₹71 (15%)",
    description: "Matte shockproof case designed to protect your phone from bumps while maintaining a sleek look."
  },
  {
    image: Iphone3,
    title: "IPhone XS",
    rupee: "₹749",
    price: "₹599",
    offer: "Save ₹150 (20%)",
    description: "Crystal clear hard case that shows your phone’s original design while protecting it from scratches."
  },
  {
    image: Iphone4,
    title: "IPhone 14",
    rupee: "₹932",
    price: "₹699",
    offer: "Save ₹233 (25%)",
    description: "Slim transparent case with flexible edges and precise cutouts for full protection and easy access."
  },
  {
    image: Iphone5,
    title: "IPhone 8 Plus (Girl Edition)",
    rupee: "₹549",
    price: "₹549",
    offer: "Buy 1 Get 1",
    description: "Trendy printed designer case with stylish patterns for a fashionable and protective phone look."
  },
  {
    image: Oneplus1,
    title: "Oneplus Nord CE4 5G",
    rupee: "₹555",
    price: "₹499",
    offer: "Save ₹56 (10%)",
    description: "Slim TPU flexible case with lightweight protection and comfortable grip for daily use."
  },
  {
    image: Oneplus2,
    title: "Oneplus Nord 2T 5G",
    rupee: "₹646",
    price: "₹549",
    offer: "Save ₹97 (15%)",
    description: "Heavy-duty shockproof cover with reinforced corners for extra drop protection."
  },
  {
    image: Oneplus3,
    title: "Oneplus Nord CE 4 5G",
    rupee: "₹749",
    price: "₹599",
    offer: "Save ₹150 (20%)",
    description: "Anti-fingerprint matte case with smooth finish and durable everyday protection."
  },
  {
    image: Oneplus4,
    title: "Oneplus X",
    rupee: "₹420",
    price: "₹399",
    offer: "Save ₹21 (5%)",
    description: "Ultra-slim transparent cover that keeps your phone protected while showing its original style."
  },
  {
    image: Oneplus5,
    title: "Oneplus 13T",
    rupee: "₹999",
    price: "₹699",
    offer: "Save ₹300 (30%)",
    description: "Rugged armor case with strong protection, raised edges, and durable design."
  },
  {
    image: Redmi1,
    title: "Redmi 9",
    rupee: "₹388",
    price: "₹349",
    offer: "Save ₹39 (10%)",
    description: "Soft silicone protective cover with comfortable grip and everyday scratch protection."
  },
  {
    image: Redmi2,
    title: "Redmi Note 12",
    rupee: "₹529",
    price: "₹449",
    offer: "Save ₹80 (15%)",
    description: "Transparent shockproof case with reinforced edges to guard against accidental drops."
  },
  {
    image: Redmi3,
    title: "Redmi 10",
    rupee: "₹454",
    price: "₹399",
    offer: "Save ₹55 (12%)",
    description: "Matte anti-scratch case designed to resist fingerprints and keep your phone looking new."
  },
  {
    image: Redmi4,
    title: "Redmi 11 Prime",
    rupee: "₹609",
    price: "₹499",
    offer: "Save ₹110 (18%)",
    description: "Stylish printed back cover combining attractive design with reliable protection."
  },
  {
    image: Redmi5,
    title: "Redmi 9A",
    rupee: "₹325",
    price: "₹299",
    offer: "Save ₹26 (8%)",
    description: "Lightweight slim case that protects against scratches and daily wear."
  },
  {
    image: Samsung1,
    title: "Samsung Galaxy S21",
    rupee: "₹875",
    price: "₹699",
    offer: "Save ₹176 (20%)",
    description: "Premium clear case with durable material and precise cutouts for a perfect fit."
  },
  {
    image: Samsung2,
    title: "Samsung Galaxy A14",
    rupee: "₹444",
    price: "₹399",
    offer: "Save ₹45 (10%)",
    description: "Soft silicone cover offering comfortable grip and protection from minor drops."
  },
  {
    image: Samsung3,
    title: "Samsung Galaxy M14",
    rupee: "₹529",
    price: "₹449",
    offer: "Save ₹80 (15%)",
    description: "Rugged shockproof case designed to absorb impacts and protect your device."
  },
  {
    image: Samsung4,
    title: "Samsung Galaxy S23",
    rupee: "₹1065",
    price: "₹799",
    offer: "Save ₹266 (25%)",
    description: "Luxury matte finish case with anti-slip grip and stylish protection."
  },
  {
    image: Samsung5,
    title: "Samsung Galaxy A54",
    rupee: "₹731",
    price: "₹599",
    offer: "Save ₹132 (18%)",
    description: "Crystal clear slim case designed to highlight your phone while keeping it protected."
  }
];


  return (
     <>
     <h1  style={{
          color: "#fff",
          textAlign: "center",
          fontSize: "2.5rem",
            paddingTop: "20px",
          marginBottom: "40px",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          textShadow: "2px 2px 8px rgba(255, 255, 255, 0.5)"
        }}>Cover-Buy any Cover online at best prices in INDIA</h1>
      <div className='cardProduct'>
        {products.map((item, index) => (
          <Card
            key={index}
            image={item.image}
            title={item.title}
            rupee={item.rupee}
            price={item.price}
            offer={item.offer}
            description={item.description}
            onAddToCart={() => addToCart(item)}   // ✅ Global Cart
          />
        ))}
      </div>
    </>

  );
}

export default Cover;
