import './App.css';
import { Routes, Route } from 'react-router-dom';

import Navbar from './Navbar';
import Hero from "./Component/Hero";
import Herocard from './Component/Herocard';
import Mobile from './Component/Mobile';
import Cover from './Component/Cover';
import Laptop from './Component/Laptop';
import Charger from './Component/Charger';
import Headphone from './Component/Headphone';
import Cartpage from './Component/Cartpage';
import { CartProvider } from './Component/Cart';

function App() {
  return (
    <CartProvider>
      <Navbar />
      <Routes>
        <Route path='/' element={ <>  <Hero />  <Herocard /> </>} />
        <Route path='/Mobile' element={<Mobile />} />
        <Route path='/Laptop' element={<Laptop />} />
        <Route path='/Cover' element={<Cover />} />
        <Route path='/Charger' element={<Charger />} />
        <Route path='/Headphone' element={<Headphone />} />
        <Route path='/Cart' element={<Cartpage />} />
      </Routes>
    </CartProvider>
  );
}

export default App;