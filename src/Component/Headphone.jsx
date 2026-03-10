import React, { useContext } from 'react';
import Card from './Card';
import { CartContext } from './Cart';

import Bluetooth1 from '/src/assets/Headphone/Bluetooth1.png'
import Bluetooth2 from '/src/assets/Headphone/Bluetooth2.png'
import Bluetooth3 from '/src/assets/Headphone/Bluetooth3.png'
import Bluetooth4 from '/src/assets/Headphone/Bluetooth4.png'
import Bluetooth5 from '/src/assets/Headphone/Bluetooth5.png'
import Bluetooth6 from '/src/assets/Headphone/Bluetooth6.png'

import Headphone1 from '/src/assets/Headphone/Headphone1.png'
import Headphone2 from '/src/assets/Headphone/Headphone2.png'
import Headphone3 from '/src/assets/Headphone/Headphone3.png'
import Headphone4 from '/src/assets/Headphone/Headphone4.png'

const Headphone = () => {

  //  Get addToCart from global context
  const { addToCart } = useContext(CartContext);

 const products = [
  {
    image: Bluetooth1,
    title: "Over-ear Headphone with Wire",
    rupee: "₹899",
    price: "₹799",
    offer: "Save ₹100 (11%)",
    description: "Comfortable wired over-ear headphones with clear stereo sound and noise isolation."
  },
  {
    image: Bluetooth2,
    title: "Wireless Over-ear Headphone",
    rupee: "₹1,799",
    price: "₹1,499",
    offer: "Save ₹300 (17%)",
    description: "Bluetooth-enabled over-ear headphones with long battery life and premium audio quality."
  },
  {
    image: Bluetooth3,
    title: "Neckband-style Wireless Earbuds",
    rupee: "₹1,129",
    price: "₹999",
    offer: "Save ₹130 (12%)",
    description: "Lightweight neckband earbuds with magnetic closure and high-quality bass."
  },
  {
    image: Bluetooth4,
    title: "Single True Wireless Earbuds",
    rupee: "₹979",
    price: "₹799",
    offer: "Save ₹180 (18%)",
    description: "Compact true wireless earbud for single-ear use with built-in microphone."
  },
  {
    image: Bluetooth5,
    title: "True Wireless Earbuds with Charging Case",
    rupee: "₹1,625",
    price: "₹1,299",
    offer: "Save ₹326 (20%)",
    description: "Premium TWS earbuds with portable charging case and fast pairing feature."
  },
  {
    image: Bluetooth6,
    title: "Over-Ear Headphone with Lightning Connector",
    rupee: "₹1,299",
    price: "₹1,099",
    offer: "Save ₹200 (15%)",
    description: "Wired over-ear headphones compatible with devices using Lightning connector."
  },
  {
    image: Headphone1,
    title: "Wired in-ear Earphones",
    rupee: "₹555",
    price: "₹499",
    offer: "Save ₹56 (10%)",
    description: "Compact in-ear earphones with tangle-free cable and balanced sound."
  },
  {
    image: Headphone2,
    title: "Wired in-ear Earphones",
    rupee: "₹625",
    price: "₹549",
    offer: "Save ₹76 (12%)",
    description: "Enhanced bass wired earphones with ergonomic design for daily use."
  },
  {
    image: Headphone3,
    title: "Black Wired In-ear Earphones with In-line Remote",
    rupee: "₹823",
    price: "₹699",
    offer: "Save ₹124 (15%)",
    description: "Premium in-ear earphones with built-in remote and microphone for calls."
  },
  {
    image: Headphone4,
    title: "Silver Wired Earphones",
    rupee: "₹665",
    price: "₹599",
    offer: "Save ₹66 (10%)",
    description: "Stylish silver wired earphones with superior clarity and durable design."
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
        }}>HeadPhones-Buy any HeadPhones online at best prices in INDIA</h1>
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
            onAddToCart={() => addToCart(item)}   
          />
        ))}
      </div>
    </>
  );
}

export default Headphone;