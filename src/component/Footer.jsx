import React from 'react'
import { TiSocialFacebook } from "react-icons/ti";
import { FaInstagram, FaYoutube, FaRegClock } from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
    // ✅ Scroll to top function (smooth scroll)
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };


    return (
        <div>
            {/* <div >
                    <h1 className='relative bottom-5 flex gap-12 font-semibold text-5xl text-amber-400'> Redefining Skin Care in F7-Islamabad</h1>
                    <p className='font-semibold text-white'>At The Royal Skin Aesthetics Clinic in F7, Islamabad, we are committed to offering advanced, personalized skin care treatments that celebrate and enhance your natural beauty. Our mission is to help you feel confident and comfortable in your own skin by providing tailored solutions designed to meet your unique needs. Experience a new level of skin care excellence, right here in Islamabad.</p>
                    <button className='cursor-pointer relative top-15 h-10 w-[200px] bg-amber-400 font-semibold text-white rounded-[20px] p-1 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:-translate-y-2'>Explore Our Services</button>
                </div> */}
            <section className='px-30 py-20 bg-cover bg-center bg-no-repeat ' style={{ backgroundImage: "url('https://images.pexels.com/photos/9665185/pexels-photo-9665185.jpeg')" }}>
                <div className='flex justify-between'>
                    <div className='w-60 '>
                        <div>
                            <img src="https://images.pexels.com/photos/2922142/pexels-photo-2922142.jpeg" alt="Logo" className="h-40 w-55 px-0 py-0" />
                        </div>
                        <div>
                            <p className='pt-10 font-semibold text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis quos ab, blanditiis quidem incidunt beatae. Facere dolorum quibusdam.</p>
                        </div>
                        <ul className='flex gap-5 pt-10'>
                            < li className="  text-2xl rounded-full p-2.5 bg-amber-400 cursor-pointer transition-transform duration-300 ease-in-out transform hover:scale-70 " ><TiSocialFacebook /></li >
                            < li className="  text-2xl rounded-full p-2.5 bg-amber-400 cursor-pointer transition-transform duration-300 ease-in-out transform hover:scale-70 " ><FaInstagram /></li >
                            < li className="  text-2xl rounded-full p-2.5 bg-amber-400 cursor-pointer transition-transform duration-300 ease-in-out transform hover:scale-70 " ><FaYoutube /></li >
                        </ul>
                    </div>

                    <div className='w-60 '>
                        <ul className='pt-10 text-white'>
                            < li className=" text-2xl pb-8">Quick Links </li >
                            <li className='rounded-b-sm p-0.5 bg-amber-400 mb-4 w-30'>   </li>
                            < li onClick={scrollToTop} className="pb-4 text-white  hover:text-amber-400 cursor-pointer"> About us</li >
                            < li onClick={scrollToTop} className="pb-4 text-white  hover:text-amber-400 cursor-pointer"> Services</li >
                            < li onClick={scrollToTop} className="pb-4  text-white  hover:text-amber-400 cursor-pointer"> Contact</li >
                        </ul>
                    </div>

                    <div className='w-60 '>
                        <ul className='pt-10 text-white'>
                            < li className=" text-2xl pb-8">Useful Links </li >
                            <li className='rounded-b-sm p-0.5 bg-amber-400 mb-4 w-30'>   </li>
                            < li className="pb-4 text-white  hover:text-amber-400 cursor-pointer"> Cookie Policy</li >
                            < li onClick={scrollToTop} className="pb-4  text-white  hover:text-amber-400 cursor-pointer"> Book An Appointment</li >
                        </ul>
                    </div>

                    <div className='w-60 '>
                        <ul className='pt-10 text-white'>
                            < li className=" text-2xl pb-8">Book an Appointment</li >
                            <li className='rounded-b-sm p-0.5 bg-amber-400 mb-4 w-30'>   </li>
                            < li className="flex gap-3 pb-4 text-white"> <FaRegClock className='text-amber-400 mt-1' />Monday-Saturday 10am-4pm</li >
                            < li className="flex gap-3 pb-4  text-white"> <FaRegClock className='text-amber-400 mt-1.5' />Sundays-Off</li >
                        </ul>
                    </div>
                </div>

                <div>
                    <hr className="border-amber-400 mt-20 mb-5" />
                    <div className='flex'>
                        <h1 className='absolute left text-white font-semibold'>Developed and managed by <i className='text-amber-400'>FurturLift</i> </h1>
                        <h1 className='absolute right-30 text-white italic'>Copyright © All rights theroyalskinaesthetics  reserved. </h1>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Footer


