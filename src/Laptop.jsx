import React from 'react';
import Card from './Card'; 

import Dell1 from "../src/assets/Laptop/Dell1.png"
import Dell2 from "../src/assets/Laptop/Dell2.png"
import Dell3 from "../src/assets/Laptop/Dell3.png"
import Dell4 from "../src/assets/Laptop/Dell4.png"
import Dell5 from "../src/assets/Laptop/Dell5.png"

const Laptop = () => {
    const products = [
        {
            image : Dell1 ,
            title : "Dell 14 Plus 2-in-1 Laptop",
            price : "₹95,090.00",
            description: "Processor:- AMD Ryzen™ AI 7 350 Processor, Operating System:- Windows 11 Home NG Premium ,Memory:- 16GB LPDDR5X 7500MT/s,Display:- 14.0-inch 16:10 FHD+ (1920x1200) "
        },
        {
            image: Dell2,
            title: "Dell 16 Plus Laptop",
            price : "₹88,390.00",
            description: "Processor:- AMD Ryzen™ AI 7 350 Processor, Operating System Windows 11 Home NG ,Memory:- 16GB LPDDR5X 7500MT/s, Storage:- 1TB M.2 PCIe NVMe Solid State Drive, Display:- 16.0-inch 16:10 FHD+ (1920x1200) "
        },
        {
            image: Dell3,
            title: "Dell 15 Plus Laptop",
            price: "₹81,390.00",
            description: "Processor:- Intel® Core™ Ultra 5 226V, Operating System:- Windows 11 Home, Copilot+ PC, Memory:- 16GB, LPDDR5X, 8533MT/s, Storage:- 512GB M.2 PCIe NVMe Solid State Drive,Display:-16 Non-Touch 2K IPS WVA Anti-Glare"
        },
        {
            image: Dell4,
            title: "Dell 14 Plus 2-in-1 Laptop",
            price: "₹106,290.00",
            description: "Processor:- Intel® Core™ Ultra 7 256V (47 TOPS NPU), Operating System:- Windows 11 Home, Copilot+ PC,Memory:- 16GB LPDDR5X 8533MT/s"
        },
        {
            image: Dell5,
            title: "Dell 15 Plus 2-in-1 Laptop",
            price: "₹77,390.00",
            description: "Processor:- AMD Ryzen™ AI 5 340 Processor, Operating System:- Windows 11 Home, Copilot+ PC, Memory:- 16GB LPDDR5X 7500MT/s"
        }
    ]
    return (
        <>
            <div className='cardProduct'>
   {products.map((item, index) => (
        <Card
          key={index}
          image={item.image}
          title={item.title}
          price={item.price}
          description={item.description}
        />
      ))}
      </div>
        </>
    );
}

export default Laptop;
