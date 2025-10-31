import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import PopupModal from './PopupModal';
import { motion } from "framer-motion";

// import logo from "C:\EGJGEN05\React\homework\images\logo1.jpeg"

function Navbar() {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [clicked, setClicked] = useState(false);
    //popupmodal
    //const [isModalOpen, setIsModalOpen] = useState(false);
    const [showPopup, setShowPopup] = useState(false);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest(".services-dropdown")) {
                setDropdownOpen(false);
                setClicked(false);
            }
        };
        document.addEventListener("click", handleClickOutside);
        return () => document.removeEventListener("click", handleClickOutside);
    }, []);

    return (
        <div>
                <motion.nav className='flex justify-between px-28 py-10 items-center mt-0 bg-zinc-800 z-50' initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}>
                    <div>
                        <img src="https://images.pexels.com/photos/2922142/pexels-photo-2922142.jpeg" alt="Logo" className="h-20 w-35 px-0 py-0" />
                    </div>
                    <div className='ml-0'>
                        <ul className='cursor-pointer flex gap-12 font-semibold text-1xl text-white transition-transform duration-300 ease-in-out transform '>
                            <li> <Link to="/home" className='hover:text-amber-400'>Home </Link></li>
                            <li> <Link to="/about" className='hover:text-amber-400'>About </Link></li>
                            <li className="relative services-dropdown"
                                onMouseEnter={() => setDropdownOpen(true)}
                                onMouseLeave={() => setDropdownOpen(false)}
                            >
                                {/* <span className="hover:text-amber-400">Services ▾</span> */}

                                <Link to="/services" className="hover:text-amber-400">Services ▾</Link>

                                {/* Dropdown Menu */}
                                {dropdownOpen && (
                                    <ul className="absolute top-8 left-0 w-48 bg-white text-black rounded-lg shadow-lg py-2 z-50">
                                        <Link to="/scooty"> <li className="px-4 py-2 hover:bg-amber-100">Scooty</li> </Link>
                                        <Link to="/ford"><li className="px-4 py-2 hover:bg-amber-100">Ford Mustang</li></Link>
                                        <Link to="/redpost"> <li className="px-4 py-2 hover:bg-amber-100">Red Postbox</li></Link>
                                        <Link to="/coke1"><li className="px-4 py-2 hover:bg-amber-100">Coca Cola 1</li></Link>
                                        <Link to="/coke2"><li className="px-4 py-2 hover:bg-amber-100">Coca Cola 2</li></Link>
                                        <Link to="/coke3"><li className="px-4 py-2 hover:bg-amber-100">Coca Cola 3</li></Link>
                                        <Link to="/ferrari1"><li className="px-4 py-2 hover:bg-amber-100">Ferrari Black & Red</li></Link>
                                        <Link to="/ferrari2"><li className="px-4 py-2 hover:bg-amber-100">Ferrari Blue</li></Link>
                                        <Link to="/ferrari3"><li className="px-4 py-2 hover:bg-amber-100">Ferrari Red</li></Link>
                                        <Link to="/store"><li className="px-4 py-2 hover:bg-amber-100">Leica Store</li></Link>
                                        <Link to="/black"><li className="px-4 py-2 hover:bg-amber-100">Black Coffee</li></Link>
                                        <Link to="/flip"><li className="px-4 py-2 hover:bg-amber-100">Flip Lighter</li></Link>
                                    </ul>
                                )}
                            </li>
                            <li> <Link to="/appointment" className='hover:text-amber-400'>Book an appoinment </Link></li>
                            <li> <Link to="/Contact" className='hover:text-amber-400'>Contact </Link></li>
                        </ul>
                    </div>
                    <div>
                        <button onClick={() => setShowPopup(true)} className='cursor-pointer h-10 w-[200px] bg-blue-950 font-semibold text-white rounded-[20px] p-1 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:-translate-y-2'>Make an Appoinment</button>
                    </div>
                </motion.nav>


            {/* Popmodal */}
            {showPopup && (
                <PopupModal onClose={() => setShowPopup(false)}>
                    <h2 className="text-xl font-bold mb-4">Book Your Appointment</h2>
                    <p className="text-gray-700 mb-5">Please fill out your details and we’ll contact you soon.</p>
                    <a
                        href="tel:+919876543210"
                        className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                    >
                        Make an Appointment
                    </a>
                </PopupModal>
            )}
        </div>
    )
}

export default Navbar
