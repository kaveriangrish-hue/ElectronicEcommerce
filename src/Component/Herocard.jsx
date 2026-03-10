import React from 'react';
import HomeChild from './HomeChild';
import { useNavigate } from "react-router-dom";

import Mobile from '/src/assets/HomeCard/Mobile.png'
import Laptop from '/src/assets/HomeCard/Laptop.png'
import Cover from '/src/assets/HomeCard/Cover.png'
import Charger from '/src/assets/HomeCard/Charger.png'
import Headphone from '/src/assets/HomeCard/Headphone.png'

const Herocard = () => {

    const navigate = useNavigate();

    const products = [
        {
            image: Mobile,
            title: "Buy any Mobile ",
            path: '/Mobile'

        },
        {
            image: Laptop,
            title: "Buy any Laptop ",
            path: '/Laptop'
        },
        {
            image: Cover,
            title: "Buy any Cover ",
            path: '/Cover'
        },
        {
            image: Charger,
            title: "Buy any Charger ",
            path: '/Charger'
        },
        {
            image: Headphone,
            title: "Buy any Headphone",
            path: '/Headphone'
        }
    ];

    const handleClick = (path) => {
        navigate(path);
    };

    return (
        <>
            <div className='cardProduct'>
                {products.map((item, index) => (
                    <div key={index} onClick={() => handleClick(item.path)}>
                        <HomeChild 
                        image={item.image}
                         title={item.title}
                        />
                    </div>
                ))}
            </div>
        </>
    );
}

export default Herocard;
