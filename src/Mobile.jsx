import React from 'react';
import Card from './Card'; 

import Samsung1 from "../src/assets/Samsung1.png"
import Samsung2 from "../src/assets/Samsung2.png"
import Samsung3 from "../src/assets/Samsung3.png"
import Samsung4 from "../src/assets/Samsung4.png"
import Samsung5 from "../src/assets/Samsung5.png"

import Oneplus from "../src/assets/Oneplus.png"
import Oneplus2 from "../src/assets/Oneplus2.png"
import Oneplus3 from "../src/assets/Oneplus3.png"
import Oneplus4 from "../src/assets/Oneplus4.png"
import Oneplus5 from "../src/assets/Oneplus5.png"

import Redmi1 from "../src/assets/Redmi1.png"
import Redmi2 from "../src/assets/Redmi2.png"
import Redmi3 from "../src/assets/Redmi3.png"
import Redmi4 from "../src/assets/Redmi4.png"
import Redmi5 from "../src/assets/Redmi5.png"

import Oppo1 from "../src/assets/Oppo1.png"
import Oppo2 from "../src/assets/Oppo2.png"
import Oppo3 from "../src/assets/Oppo3.png"
import Oppo4 from "../src/assets/Oppo4.png"
import Oppo5 from "../src/assets/Oppo5.png"

import Nothing1 from "../src/assets/Nothing1.png"
import Nothing2 from "../src/assets/Nothing2.png"
import Nothing3 from "../src/assets/Nothing3.png"
import Nothing4 from "../src/assets/Nothing4.png"
import Nothing5 from "../src/assets/Nothing5.png"

import Iphone1 from "../src/assets/Iphone1.png"
import Iphone2 from "../src/assets/Iphone2.png"
import Iphone3 from "../src/assets/Iphone3.png"
import Iphone4 from "../src/assets/Iphone4.png"
import Iphone5 from "../src/assets/Iphone5.png"


const Accessories = () => {
    const products = [
        {
            image: Samsung1,
            title: "Samsung Galaxy 10",
            description: "Latest Mobile Phone with advance facility"
        },
        {
            image: Samsung2,
            title: "Samsung Galaxy 10e",
            description: "Latest Mobile Phone with ultra feature"
        },
        {
            image: Samsung3,
            title: "Samsung Galaxia s23 ",
            description: "Latest Mobile Phone ultra transparent "
        },
        {
            image: Samsung4 ,
            title: "Samsung galaxy S8",
            description: "Latest Mobile Phone samsung "
        },
        {
            image: Samsung5,
            title: "Samsung Z flip6",
            description: "Latest Mobile Phone with Z flip"
        },
        {
            image: Oneplus,
            title: "OnePlus 5G",
            description: "Latest Mobile Phone with 5G"
        },
        {
            image: Oneplus2,
            title: "OnePlus 10R",
            description: "Latest Mobile Phone with 10R"
        },
        {
            image: Oneplus3,
            title: "OnePlus nord CE2 5G",
            description: "Latest Mobile Phone with 5G facility"
        },
        {
            image: Oneplus4,
            title: "OnePlus nord CE2 Lite",
            description: "Latest Mobile Phone with all facility"
        },
        {
            image: Oneplus5,
            title: "OnePlus 13R",
            description: "Latest Mobile Phone ultra round facility"
        },
        {
            image: Redmi1,
            title: "Redmi 4X 4G LTE",
            description: "Redmi phone with ultra feature"
        },
        {
            image: Redmi2,
            title: "Redmi 3 PRO",
            description: "Redmi pro model"
        },
        {
            image: Redmi3 ,
            title: "Redmi NOTE 4",
            description: "Redmi phone with advance featur"
        },
        {
            image: Redmi4,
            title: "Xiaomi Redmi 4X Smartphone",
            description: "This phone give all facility like pro camera"
        },
        {
            image: Redmi5,
            title: "Redmi 5G",
            description: "5G phone with all facility"
        },
        {
            image: Oppo1,
            title: "Oppo 5G",
            description: "Mobile with all ultra feature"
        },
        {
            image: Oppo2,
            title: "Oppo A16",
            description: "Mobile with spacious memory"
        },
        {
            image: Oppo3,
            title: "Oppo A53",
            description: "Mobile with spacious memory and camera"
        },
        {
            image: Oppo4,
            title: "Oppo F19",
            description: "Mobile with 5G facility"
        },
        {
            image: Oppo5,
            title: "Oppo A73 5G Specs",
            description: " Latest oppo model"
        },
        {
            image: Nothing1,
            title: "Nothing mobile 5G",
            description: "Latest model of nothing"
        },
        {
            image: Nothing2,
            title: "Nothing 3a et 3a Pro",
            description: "Mobile with all feature"
        },
        {
            image: Nothing3,
            title: "Nothing unveils",
            description: "phone with supicious look and memory"
        },
        {
            image:Nothing4 ,
            title: "Nothing 5G",
            description: "phone with ultra feature"
        },
        {
            image: Nothing5,
            title: "Nothing 10e",
            description: "Phone available in all color"
        },
        {
            image: Iphone1 ,
            title: "Iphone X",
            description: "Provide advance feature like security"
        },
          {
            image: Iphone2,
            title: "Phone8",
            description: "Provide all feature and camera security"
        },
          {
            image: Iphone3,
            title: "Iphone 15",
            description: "Iphone with all facilty"
        },
          {
            image: Iphone4,
            title: "Iphone 16",
            description: "Iphone with ulta feature"
        },
          {
            image: Iphone5,
            title: "Iphone 17",
            description: "Latest mobile phone"
        },
       
      
    ]
    return (
        <>
 <div className='cardProduct'>
   {products.map((item, index) => (
        <Card
          key={index}
          image={item.image}
          title={item.title}
          description={item.description}
        />
      ))}
      </div>
        </>
    );
}

export default Accessories;
