import React, { useContext } from 'react';
import Card from './Card';
import { CartContext } from '../Component/Cart';

import Iphone1 from '/src/assets/Charger/Iphone1.png'
import Iphone2 from '/src/assets/Charger/Iphone2.png'
import Iphone3 from '/src/assets/Charger/Iphone3.png'
import Iphone4 from '/src/assets/Charger/Iphone4.png'
import Iphone5 from '/src/assets/Charger/Iphone5.png'

import Charger1 from '/src/assets/Charger/Charger1.png'
import Charger2 from '/src/assets/Charger/Charger2.png'
import Charger3 from '/src/assets/Charger/Charger3.png'
import Charger4 from '/src/assets/Charger/Charger4.png'

import Power1 from '/src/assets/Charger/Power1.png'
import Power2 from '/src/assets/Charger/Power2.png'
import Power3 from '/src/assets/Charger/Power3.png'

import Watch1 from '/src/assets/Charger/Watch1.png'
import Watch2 from '/src/assets/Charger/Watch2.png'
import Watch3 from '/src/assets/Charger/Watch3.png'

const Charger = () => {

    //  Get addToCart from global context
        const { addToCart } = useContext(CartContext);
  const products = [
  {
    image: Iphone1,
    title: "Apple 20W USB-C Charger",
    rupee: "₹899",
    price: "₹699",
    offer: "Save ₹200 (22%)",
    description: "Official Apple USB-C fast charger with compact design and overheat protection."
  },
  {
    image: Iphone2,
    title: "Apple MagSafe Charger Data-Cable",
    rupee: "₹1,499",
    price: "₹1,199",
    offer: "Save ₹300 (20%)",
    description: "MagSafe charger with reliable magnetic alignment for wireless fast charging."
  },
  {
    image: Iphone3,
    title: "Belkin BoostCharger Pro",
    rupee: "₹1,199",
    price: "₹899",
    offer: "Save ₹300 (25%)",
    description: "High-speed charger with multiple safety features for all compatible devices."
  },
  {
    image: Iphone4,
    title: "Apple 35W Dual USB-C Port Adapter",
    rupee: "₹2,999",
    price: "₹2,399",
    offer: "Save ₹600 (20%)",
    description: "Dual-port charger for simultaneous high-speed charging of two devices."
  },
  {
    image: Iphone5,
    title: "iPhone Wireless Charger",
    rupee: "₹1,699",
    price: "₹1,299",
    offer: "Save ₹400 (24%)",
    description: "Qi-certified wireless charger for fast and safe charging without cables."
  },
  {
    image: Charger1,
    title: "All Types Mobile-Charger Data Cable",
    rupee: "₹699",
    price: "₹499",
    offer: "Save ₹200 (29%)",
    description: "Durable multi-device charging cable compatible with Android and iOS devices."
  },
  {
    image: Charger2,
    title: "Micro-USB Charger",
    rupee: "₹449",
    price: "₹299",
    offer: "Save ₹150 (33%)",
    description: "Compact micro-USB charger with 2A output for fast and stable charging."
  },
  {
    image: Charger3,
    title: "Micro USB Charger with Ultra 3.1A Fast Charging",
    rupee: "₹599",
    price: "₹399",
    offer: "Save ₹200 (33%)",
    description: "High-output micro-USB charger that can charge two devices simultaneously."
  },
  {
    image: Charger4,
    title: "Zebronics MU240 Micro USB Charger",
    rupee: "₹649",
    price: "₹499",
    offer: "Save ₹150 (23%)",
    description: "Reliable micro-USB charger with premium build and fast charging support."
  },
  {
    image: Power1,
    title: "10,000mAh Power Bank",
    rupee: "₹1,399",
    price: "₹1,099",
    offer: "Save ₹300 (21%)",
    description: "Compact power bank with dual USB output and fast charging capability."
  },
  {
    image: Power2,
    title: "20,000mAh Fast Charging Power Bank",
    rupee: "₹2,199",
    price: "₹1,799",
    offer: "Save ₹400 (18%)",
    description: "High-capacity backup with quick charge technology and LED battery indicator."
  },
  {
    image: Power3,
    title: "Mini Pocket Power Bank",
    rupee: "₹1,199",
    price: "₹899",
    offer: "Save ₹300 (25%)",
    description: "Slim and portable power bank for daily charging on the go."
  },
  {
    image: Watch1,
    title: "Smart Fitness Watch Charger",
    rupee: "₹799",
    price: "₹499",
    offer: "Save ₹300 (38%)",
    description: "Compact magnetic charger compatible with most smart fitness watches."
  },
  {
    image: Watch2,
    title: "Wireless Charger for SmartWatch & Bluetooth",
    rupee: "₹1,099",
    price: "₹799",
    offer: "Save ₹300 (27%)",
    description: "Wireless charging pad for smartwatches, Bluetooth devices, and small electronics."
  },
  {
    image: Watch3,
    title: "Wireless Charger for SmartWatch, Bluetooth & Phone",
    rupee: "₹1,699",
    price: "₹1,299",
    offer: "Save ₹400 (24%)",
    description: "All-in-one wireless charger for phones, smartwatches, and Bluetooth devices."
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
        }}>Charger-Buy any Charger online at best prices in INDIA</h1>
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

export default Charger;
