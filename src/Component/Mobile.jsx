import React, { useContext } from 'react';
import Card from './Card';
import { CartContext } from './Cart';

import Samsung1 from "/src/assets/Samsung1.png"
import Samsung2 from "/src/assets/Samsung2.png"
import Samsung3 from "/src/assets/Samsung3.png"
import Samsung4 from "/src/assets/Samsung4.png"
import Samsung5 from "/src/assets/Samsung5.png"

import Oneplus from "/src/assets/Oneplus.png"
import Oneplus2 from "/src/assets/Oneplus2.png"
import Oneplus3 from "/src/assets/Oneplus3.png"
import Oneplus4 from "/src/assets/Oneplus4.png"
import Oneplus5 from "/src/assets/Oneplus5.png"

import Redmi1 from "/src/assets/Redmi1.png"
import Redmi2 from "/src/assets/Redmi2.png"
import Redmi3 from "/src/assets/Redmi3.png"
import Redmi4 from "/src/assets/Redmi4.png"
import Redmi5 from "/src/assets/Redmi5.png"

import Oppo1 from "/src/assets/Oppo1.png"
import Oppo2 from "/src/assets/Oppo2.png"
import Oppo3 from "/src/assets/Oppo3.png"
import Oppo4 from "/src/assets/Oppo4.png"
import Oppo5 from "/src/assets/Oppo5.png"

import Nothing1 from "/src/assets/Nothing1.png"
import Nothing2 from "/src/assets/Nothing2.png"
import Nothing3 from "/src/assets/Nothing3.png"
import Nothing4 from "/src/assets/Nothing4.png"
import Nothing5 from "/src/assets/Nothing5.png"

import Iphone1 from "/src/assets/Iphone1.png"
import Iphone2 from "/src/assets/Iphone2.png"
import Iphone3 from "/src/assets/Iphone3.png"
import Iphone4 from "/src/assets/Iphone4.png"
import Iphone5 from "/src/assets/Iphone5.png"

const Accessories = () => {

    //  Get addToCart from global context
          const { addToCart } = useContext(CartContext);

 const products = [

// Samsung
{
image: Samsung1,
title: "Samsung Galaxy 10",
rupee: "₹13,500",
price: "₹12,000",
offer: "Save ₹1,500 (11%)",
description: "6.1-inch FHD+ AMOLED display, 8GB RAM, 128GB storage, dual rear cameras (12MP+12MP), 3400mAh battery, Android 10, Exynos 9820 processor."
},
{
image: Samsung2,
title: "Samsung Galaxy 10e",
rupee: "₹17,500",
price: "₹15,000",
offer: "Save ₹2,500 (14%)",
description: "Compact 5.8-inch Super AMOLED display, 6GB RAM, 128GB storage, single rear camera 12MP, 3100mAh battery, fast charging, Exynos 9820 processor."
},
{
image: Samsung3,
title: "Samsung Galaxy S23",
rupee: "₹16,000",
price: "₹14,000",
offer: "Save ₹2,000 (12%)",
description: "6.1-inch Dynamic AMOLED 2X, 8GB RAM, 256GB storage, triple rear camera 50MP+12MP+10MP, Snapdragon 8 Gen 2, 3900mAh battery, 5G connectivity."
},
{
image: Samsung4,
title: "Samsung Galaxy S8",
rupee: "₹19,500",
price: "₹18,000",
offer: "Save ₹1,500 (8%)",
description: "5.8-inch Quad HD+ Super AMOLED display, 4GB RAM, 64GB storage, single rear camera 12MP, 3000mAh battery, iris scanner, Android 7.0 Nougat."
},
{
image: Samsung5,
title: "Samsung Z Flip6",
rupee: "₹18,800",
price: "₹15,000",
offer: "Save ₹3,800 (20%)",
description: "6.7-inch foldable AMOLED display, 8GB RAM, 256GB storage, dual rear cameras 12MP+12MP, 3300mAh battery, Snapdragon 8+ Gen 1, 5G support."
},

// OnePlus
{
image: Oneplus,
title: "OnePlus 5G",
rupee: "₹18,000",
price: "₹15,000",
offer: "Save ₹3,000 (17%)",
description: "6.55-inch Fluid AMOLED, 8GB RAM, 128GB storage, triple rear camera 48MP+16MP+2MP, 4500mAh battery, fast Warp Charge, Android 12, 5G capable."
},
{
image: Oneplus2,
title: "OnePlus 10R",
rupee: "₹39,000",
price: "₹35,000",
offer: "Save ₹4,000 (10%)",
description: "6.7-inch AMOLED display 120Hz, 12GB RAM, 256GB storage, 50MP+8MP+2MP triple cameras, 4500mAh battery, 150W fast charging, MediaTek Dimensity 8100 Max."
},
{
image: Oneplus3,
title: "OnePlus Nord CE2 5G",
rupee: "₹34,800",
price: "₹30,000",
offer: "Save ₹4,800 (14%)",
description: "6.43-inch AMOLED, 6GB RAM, 128GB storage, 64MP+2MP+2MP triple rear cameras, 4500mAh battery, 65W fast charging, Snapdragon 695 5G."
},
{
image: Oneplus4,
title: "OnePlus Nord CE2 Lite",
rupee: "₹17,500",
price: "₹15,500",
offer: "Save ₹2,000 (11%)",
description: "6.6-inch LCD display, 4GB RAM, 64GB storage, 64MP triple camera, 5000mAh battery, 33W fast charging, Snapdragon 695 5G."
},
{
image: Oneplus5,
title: "OnePlus 13R",
rupee: "₹16,700",
price: "₹12,500",
offer: "Save ₹4,200 (25%)",
description: "6.78-inch AMOLED 120Hz, 8GB RAM, 128GB storage, 50MP+8MP+2MP triple camera, 4500mAh battery, Warp Charge 65W, Snapdragon 888."
},

// Redmi
{
image: Redmi1,
title: "Redmi 4X 4G LTE",
rupee: "₹22,000",
price: "₹20,000",
offer: "Save ₹2,000 (9%)",
description: "5.0-inch HD display, 3GB RAM, 32GB storage, 13MP rear camera, 4100mAh battery, Snapdragon 435, Android MIUI 10."
},
{
image: Redmi2,
title: "Redmi 3 Pro",
rupee: "₹13,000",
price: "₹12,000",
offer: "Save ₹1,000 (8%)",
description: "5.0-inch HD display, 2GB RAM, 16GB storage, 13MP rear camera, 4100mAh battery, Snapdragon 616 processor."
},
{
image: Redmi3,
title: "Redmi Note 4",
rupee: "₹11,500",
price: "₹10,000",
offer: "Save ₹1,500 (13%)",
description: "5.5-inch Full HD display, 3GB RAM, 32GB storage, 13MP+5MP camera, 4100mAh battery, Snapdragon 625 chipset."
},
{
image: Redmi4,
title: "Xiaomi Redmi 4X",
rupee: "₹26,000",
price: "₹22,000",
offer: "Save ₹4,000 (16%)",
description: "5.0-inch HD display, 4GB RAM, 64GB storage, 13MP rear camera, 4100mAh battery, Snapdragon 435 processor, MIUI 10."
},
{
image: Redmi5,
title: "Redmi 5G",
rupee: "₹15,500",
price: "₹12,500",
offer: "Save ₹3,000 (19%)",
description: "6.53-inch FHD+ display, 4GB RAM, 64GB storage, 48MP+8MP+2MP triple camera, 5000mAh battery, MediaTek Dimensity 700 5G."
},

// Oppo
{
image: Oppo1,
title: "Oppo 5G",
rupee: "₹17,000",
price: "₹15,000",
offer: "Save ₹2,000 (12%)",
description: "6.4-inch AMOLED display, 8GB RAM, 128GB storage, 48MP+8MP+2MP triple camera, 4310mAh battery, 5G connectivity, ColorOS 11."
},
{
image: Oppo2,
title: "Oppo A16",
rupee: "₹27,800",
price: "₹25,000",
offer: "Save ₹2,800 (10%)",
description: "6.52-inch HD+ display, 4GB RAM, 64GB storage, 13MP triple camera, 4230mAh battery, MediaTek Helio G35, ColorOS 11."
},
{
image: Oppo3,
title: "Oppo A53",
rupee: "₹36,500",
price: "₹30,000",
offer: "Save ₹6,500 (18%)",
description: "6.5-inch 90Hz display, 4GB RAM, 64GB storage, triple camera 13MP+2MP+2MP, 5000mAh battery, Snapdragon 460."
},
{
image: Oppo4,
title: "Oppo F19",
rupee: "₹29,500",
price: "₹25,000",
offer: "Save ₹4,500 (15%)",
description: "6.43-inch AMOLED, 6GB RAM, 128GB storage, 48MP triple camera, 5000mAh battery, MediaTek Helio P95."
},
{
image: Oppo5,
title: "Oppo A73 5G",
rupee: "₹12,800",
price: "₹10,000",
offer: "Save ₹2,800 (22%)",
description: "6.56-inch AMOLED display, 6GB RAM, 128GB storage, 16MP dual cameras, 4100mAh battery, 5G support."
},

];



 
 
  return (
      <>

      <h1
        style={{
          color: "#fff",
          textAlign: "center",
          fontSize: "2.5rem",
          paddingTop: "20px",
          marginBottom: "40px",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          textShadow: "2px 2px 8px rgba(255, 255, 255, 0.5)"
        }}
      >
        Mobile Phones - Buy any Mobile Phones online at best prices in INDIA
      </h1>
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
};

export default Accessories;