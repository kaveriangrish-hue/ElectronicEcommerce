import React, { useContext } from 'react';
import Card from './Card';
import { CartContext } from './Cart';


// DEll LAPTOP
import Dell1 from "/src/assets/Laptop/Dell1.png"
import Dell2 from "/src/assets/Laptop/Dell2.png"
import Dell3 from "/src/assets/Laptop/Dell3.png"
import Dell4 from "/src/assets/Laptop/Dell4.png"
import Dell5 from "/src/assets/Laptop/Dell5.png"

import Hp1 from "/src/assets/Laptop/Hp1.png"
import Hp2 from "/src/assets/Laptop/Hp2.png"
import Hp3 from "/src/assets/Laptop/Hp3.png"
import Hp4 from "/src/assets/Laptop/Hp4.png"
import Hp5 from "/src/assets/Laptop/Hp5.png"

import Asus1 from "/src/assets/Laptop/Asus1.png"
import Asus2 from "/src/assets/Laptop/Asus2.png"
import Asus3 from "/src/assets/Laptop/Asus3.png"
import Asus4 from "/src/assets/Laptop/Asus4.png"
import Asus5 from "/src/assets/Laptop/Asus5.png"

import Mackbook1 from "/src/assets/Laptop/Mackbook1.png"
import Mackbook2 from "/src/assets/Laptop/Mackbook2.png"
import Mackbook3 from "/src/assets/Laptop/Mackbook3.png"
import Mackbook4 from "/src/assets/Laptop/Mackbook4.png"
import Mackbook5 from "/src/assets/Laptop/Mackbook5.png"

const Laptop = () => {

    //  Get addToCart from global context
    const { addToCart } = useContext(CartContext);

    const products = [

        {
            image: Dell1,
            title: "Dell 14 Plus 2-in-1 Laptop",
            rupee: "₹1,00000",
            price: "₹95,090.00",
            offer: "Gear Starting at $5.99",
            description: "Processor:- AMD Ryzen™ AI 7 350 Processor, Operating System:- Windows 11 Home NG Premium ,Memory:- 16GB LPDDR5X 7500MT/s,Display:- 14.0-inch 16:10 FHD+ (1920x1200) "
        },
        {
            image: Dell2,
            title: "Dell 16 Plus Laptop",
            rupee: "₹1,50,000",
            price: "₹88,390.00",
            offer: "Up To 50% Off on Computers & Accessories",
            description: "Processor:- AMD Ryzen™ AI 7 350 Processor, Operating System Windows 11 Home NG ,Memory:- 16GB LPDDR5X 7500MT/s, Storage:- 1TB M.2 PCIe NVMe Solid State Drive, Display:- 16.0-inch 16:10 FHD+ (1920x1200) "
        },
        {
            image: Dell3,
            title: "Dell 15 Plus Laptop",
            rupee: "₹1,50,000",
            price: "₹81,390.00",
            offer: "Flat Rs.6000 Off on HSBC Credit Cards Only",
            description: "Processor:- Intel® Core™ Ultra 5 226V, Operating System:- Windows 11 Home, Copilot+ PC, Memory:- 16GB, LPDDR5X, 8533MT/s, Storage:- 512GB M.2 PCIe NVMe Solid State Drive,Display:-16 Non-Touch 2K IPS WVA Anti-Glare"
        },
        {
            image: Dell4,
            title: "Dell 14 Plus 2-in-1 Laptop",
            rupee: "₹1,50,000",
            price: "₹106,290.00",
            offer: "Up to Rs.7500 Savings on HSBC Credit Card EMI",
            description: "Processor:- Intel® Core™ Ultra 7 256V (47 TOPS NPU), Operating System:- Windows 11 Home, Copilot+ PC,Memory:- 16GB LPDDR5X 8533MT/s"
        },
        {
            image: Dell5,
            title: "Dell 15 Plus 2-in-1 Laptop",
            rupee: "₹1,50,000",
            price: "₹77,390.00",
            offer: "Grab Best Deals on Accessories",
            description: "Processor:- AMD Ryzen™ AI 5 340 Processor, Operating System:- Windows 11 Home, Copilot+ PC, Memory:- 16GB LPDDR5X 7500MT/s"
        },

        {
            image: Hp1,
            title: "HP victus 39.6cm(15.6) Gaming Laptop 15-fb3118AX",
            rupee: "₹1,50,000",
            price: "₹93,699",
            offer: "Rs. 3000 Off on HP Victus 39.6 cm Gaming Laptop",
            description: "Processor:- AMD Ryzen™ 7-7445HS processor, Window:- Windows 11 Home,Display:- 39.6 cm (15.6) diagonal FHD 144 Hz IPS 300 nits display, Ram:- 16 GB DDR5-5600 RAM, Storage:- 512 GB SSD Hard Drive"
        },
        {
            image: Hp2,
            title: "HP OmniBook 7 35.6cm(14) AI 14-fr0116TU  ",
            rupee: "₹1,50,000",
            price: "₹156,036",
            offer: "Get up to ₹25,000 off on exchange of your current laptop",
            description: "Processor:- Intel® Core™ Ultra 7 processor, Window:- Windows 11 Home, Display:- 35.6 cm (14) diagonal 3K OLED 120 Hz SDR 400 nits HDR 500 nits display, Ram:- 32 GB LPDDR5-5200 RAM, Storage:- 1 TB SSD Hard Drive"
        },
        {
            image: Hp3,
            title: "HP Laptop 39.6cm(15.6) 15-fd1254TU",
            rupee: "₹85,000",
            price: "₹72,394",
            offer: "Save ₹12,606 + No Cost EMI Available",
            description: "Processor:- Intel® Core™ Ultra 5 processo, Window:- Windows 11 Home, Display:- 39.6 cm (15.6) diagonal, FHD IPS display, Ram:- 16 GB DDR5-5600 RAM, Storage:- 512 GB SSD Hard Drive"
        },
        {
            image: Hp4,
            title: "HP OmniBook 5 Flip 35.6cm(14) 14-fp0790TU",
            rupee: "₹1,05,000",
            price: "₹90,699",
            offer: "Flat ₹6000 Off on Select Credit Cards",
            description: "Processor:- 13th Generation Intel® Core™ i5 processor, Window:- Windows 11 Home Single Language, Display:- 35.6 cm (14) diagonal 2K IPS display , Ram:- 16 GB LPDDR5-5200 RAM, Storage:- 1 TB SSD Hard Drive"
        },
        {
            image: Hp5,
            title: "HP Laptop 39.6cm(15.6) 15-fc0500AU",
            rupee: "₹52,000",
            price: "₹42,399",
            offer: "Save ₹9,601 + Up To 40% Off + Bank Discount",
            description: "Processor:- AMD Ryzen™ 3-7320U processor, Window:- Windows 11 Home, Display:- 39.6 cm (15.6) diagonal FHD display, Ram:- 8 GB 5500 LPDDR5 (on-board) RAM , Storage: 512 GB SSD Hard Drive"
        },
        {
            image: Asus1,
            title: "ASUS Vivobook S16 M3607KA-SH099WS; Copilot+ PC",
            rupee: "₹1,10,990",
            price: "₹104,990.00",
            offer: "Save ₹6,000 + Free Backpack",
            description: "Processor:- Up to AMD Ryzen™ AI 7 350 processor, Window:- Windows 11 Home - ASUS recommends Windows 11 Pro for business, Display:- 16” FHD OLED NanoEdge display, Operating System:- Windows 11 Home ASUS recommends Windows 11 Pro for business, Memory:- 16GB DDR5 on board RAM expandable upto 32GB using 1x DDR5 SO-DIMM slot,Storage:- 1TB M.2 NVMe™ PCIe® 4.0 SSD"
        },
        {
            image: Asus2,
            title: "ROG Flow Z13 (2025)",
            rupee: "₹2,39,990",
            price: "₹199,990.00",
            offer: "Save ₹40,000 + No Cost EMI",
            description: "Processor:- AMD Ryzen™ AI MAX 390 Processor, Window:- Windows 11 Home, Display:- 34.03cm (13.4) 2.5K (2560 x 1600, WQXGA) 16:10 180Hz ROG Nebula Display, Operating System:- Windows 11 Home - ASUS recommends Windows 11 Pro for business, Storage:- 1TB PCIe® 4.0 NVMe™ M.2 SSD (2230), "
        },
        {
            image: Asus3,
            title: "ASUS TUF Gaming A14 FA401EA-RG019WS; Copilot+ PC",
            rupee: "₹2,15,990",
            price: "₹179,990.00",
            offer: "Save ₹36,000 + Gaming Bundle Offer",
            description: "Processor:- AMD Ryzen™ AI MAX+ 392 Processor, Window:-Up to Windows 11 Home, Display:- 35.56 cm (14) 2.5K (2560 x 1600, WQXGA) display, Operating System:- Windows 11 Home - ASUS recommends Windows 11 Pro for business, Storage:- 1TB PCIe® 4.0 NVMe™ M.2 SSD expandable upto 4TB "
        },
        {
            image: Asus4,
            title: "ASUS Vivobook S16 (S3607)",
            rupee: "₹86,990",
            price: "₹60,990.00",
            offer: "Save ₹26,000 + Card Payment Discount",
            description: "Processor:- 13th Gen Intel® Core™ i5-13420H Processor, Window:- Windows 11 Home,Display:- 40.64 cms (16) FHD (1920 x 1200) OLED display,  Operating System:- Windows 11 Home - ASUS recommends Windows 11 Pro for business, Storage:- 512GB M.2 NVMe™ PCIe® 4.0 SSD, "
        },
        {
            image: Asus5,
            title: "Asus Vivobook S14(S3407)",
            rupee: "₹84,990",
            price: "₹56,990.00",
            offer: "Save ₹28,000 + Exchange Offer",
            description: "Processor:- Intel® Core™ i5-13420H Processor, Window:- Windows 11 Home, Display:- 35.56cm (14), FHD+ (1920 x 1200) 16:10 aspect ratio, Operating System:- Windows 11 Home - ASUS recommends Windows 11 Pro for business, Storage:- 512GB M.2 NVMe™ PCIe® 4.0 SSD storage"
        },
        {
            image: Mackbook1,
            title: "MacBook Air 13-inch (M3)",
            rupee: "₹1,24,900",
            price: "₹1,14,900",
            offer: "Up to ₹10,000 Instant Bank Discount",
            description: "Processor:- Apple M3 chip, Operating System:- macOS, Display:- 13.6-inch Liquid Retina display, Memory:- 8GB Unified Memory, Storage:- 256GB SSD"
        },
        {
            image: Mackbook2,
            title: "MacBook Air 15-inch (M3)",
            rupee: "₹1,44,900",
            price: "₹1,34,900",
            offer: "No Cost EMI Available + Exchange Offer",
            description: "Processor:- Apple M3 chip, Operating System:- macOS, Display:- 15.3-inch Liquid Retina display, Memory:- 8GB Unified Memory, Storage:- 256GB SSD"
        },
        {
            image: Mackbook3,
            title: "MacBook Pro 14-inch (M3)",
            rupee: "₹1,84,900",
            price: "₹1,69,900",
            offer: "Save up to ₹15,000 with Bank Offers",
            description: "Processor:- Apple M3 chip, Operating System:- macOS, Display:- 14-inch Liquid Retina XDR display, Memory:- 8GB Unified Memory, Storage:- 512GB SSD"
        },
        {
            image: Mackbook4,
            title: "MacBook Pro 14-inch (M3 Pro)",
            rupee: "₹2,19,900",
            price: "₹1,99,900",
            offer: "Up to ₹20,000 Exchange Bonus",
            description: "Processor:- Apple M3 Pro chip, Operating System:- macOS, Display:- 14-inch Liquid Retina XDR display, Memory:- 18GB Unified Memory, Storage:- 512GB SSD"
        },
        {
            image: Mackbook5,
            title: "MacBook Pro 16-inch (M3 Max)",
            rupee: "₹2,79,900",
            price: "₹2,49,900",
            offer: "Special Student Discount Available",
            description: "Processor:- Apple M3 Max chip, Operating System:- macOS, Display:- 16-inch Liquid Retina XDR display, Memory:- 36GB Unified Memory, Storage:- 1TB SSD"
        }
    ]
    return (
        <>
            <h1 style={{
                color: "#fff",
                textAlign: "center",
                fontSize: "2.5rem",
                paddingTop: "20px",
                marginBottom: "40px",
                fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
                textShadow: "2px 2px 8px rgba(255, 255, 255, 0.5)"
            }}>Laptop-Buy any Laptop online at best prices in INDIA</h1>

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

export default Laptop;
