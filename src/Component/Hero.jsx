import React from 'react';
import "../Hero.css"

import Home from '/src/assets/Home/Home.png'

const Hero = () => {
    return (
        <div className='main'>
            <div className='content'>
                <h1>Mobile Phones, Covers, Laptops, Chargers, Headphones & More! </h1>

                <p>"Upgrade Your Tech, Upgrade Your Life! 😊 Get the best deals, latest models, and top-notch accessories. Shop now and level up!"</p>
            </div>
            <div className='image'>
                <img src={Home} />
            </div>
            
        </div>
    );
}

export default Hero;
