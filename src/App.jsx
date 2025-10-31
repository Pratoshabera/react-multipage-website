import React from 'react';
import { motion } from "framer-motion";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './component/Navbar';
import Herosection from './component/Herosection';
import Footer from './component/Footer';
import Contact from './component/Contact'; // ✅ Import Contact page
import About from './component/About';
import Appointment from './component/Appointment';
import Services from './component/Services';
import Scooty from './component/Scooty';
import Ford_mustang from './component/Ford_mustang';
import Redpost from './component/Redpost';
import Cocacola1 from './component/Cocacola1';
import Cocacola2 from './component/Cocacola2';
import Cocacola3 from './component/Cocacola3';
import Ferraribr from './component/Ferraribr';
import Ferrariblue from './component/Ferrariblue';
import Ferrarired from './component/Ferrarired';
import Leicastore from './component/Leicastore';
import Blackcoffee from './component/Blackcoffee';
import Fliplighter from './component/Fliplighter';
import Fixedicons from './component/Fixedicons';
import PromoSection from './component/PromoSection';
import ScrollToTop from './component/Scrolltotop';

function App() {
  return (
    <Router>
      <Navbar />
      <ScrollToTop/>

      <Routes>
        <Route path="/" element={<Herosection />} />
        <Route path="/home" element={<Herosection />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/appointment" element={<Appointment/>} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/scooty" element={<Scooty/>}/>
        <Route path="/ford" element={<Ford_mustang/>}/>
        <Route path="/redpost" element={<Redpost/>}/>
        <Route path="/coke1" element={<Cocacola1/>}/>
        <Route path="/coke2" element={<Cocacola2/>}/>
        <Route path="/coke3" element={<Cocacola3/>}/>
        <Route path="/ferrari1" element={<Ferraribr/>}/>
        <Route path="/ferrari2" element={<Ferrariblue/>}/>
        <Route path="/ferrari3" element={<Ferrarired/>}/>
        <Route path="/store" element={<Leicastore/>}/>
        <Route path="/black" element={<Blackcoffee/>}/>
        <Route path="/flip" element={<Fliplighter/>}/>
        <Route path="/promo" element={<PromoSection/>}/>

        
      </Routes>
      <Fixedicons/>
      <Footer />
    </Router>
  );
}

export default App;