import React from 'react'
import { motion } from "framer-motion";
import Slider from "react-slick";
import { FaPhoneAlt, FaArrowRight, FaHandHoldingUsd, FaCheckCircle, FaPhone, FaWhatsapp } from 'react-icons/fa';
import { LiaStethoscopeSolid } from "react-icons/lia";
import { FaUserDoctor } from "react-icons/fa6";

// swiper imports
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Reusable Components
import PromoSection from './PromoSection';
import Modern_technology from './Modern_technology';
import Testimonials from './Testimonials';
import Ourservices from './Ourservices';
import Fixedicons from './Fixedicons';
import { Link } from 'react-router-dom';

function Herosection() {
    return (

        <div>
            {/* Fixedicons */}
            <section>
                <Fixedicons />
            </section>

            {/* Redefining Skin Care in F7-Islamabad */}
            <section>

                <div className='px-30 py-48 bg-cover bg-center bg-no-repeat ' style={{ backgroundImage: "url('https://images.pexels.com/photos/34378044/pexels-photo-34378044.jpeg')" }}>
                    <motion.h1
                        className='relative bottom-5 flex gap-12 font-semibold text-5xl text-amber-400'
                        initial={{ x: -100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        Lorem ipsum dolor sit amet  isaylee hic
                    </motion.h1>
                    <motion.p
                        className='font-semibold text-white'
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                    >
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam reiciendis illo itaque ab repudiandae modi neque quae aliquam et quos facere laborum amet laudantium, earum quam? Rem esse officiis hic! Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facere dignissimos, repellat rem, eius ab laboriosam maiores laudantium quaerat, aliquid impedit dicta ex eaque.
                    </motion.p>
                    <Link to="/services">
                        <motion.button
                            className='cursor-pointer relative top-15 h-10 w-[200px] bg-amber-400 font-semibold text-white rounded-[20px] p-1 transition-transform duration-300 ease-in-out transform hover:scale-110 hover:-translate-y-2 hover:bg-amber-500'
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                        >
                            Explore Our Services
                        </motion.button>
                    </Link>
                </div>
                <div className='flex justify-between gap-5'>
                    <motion.div
                        className='relative top-[-55px] left-25 bg-white rounded-2xl w-[650px] p-10 flex justify-between shadow-lg'
                        initial={{ opacity: 0, y: 80, x: -50 }} // start lower and left
                        whileInView={{ opacity: 1, y: 0, x: 0 }} // end at original position
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true }} // animate only once when scrolled into view
                    >
                        <div>
                            <h1 className='relative bottom-5 flex gap-12 font-semibold text-3xl text-amber-400 w-[315px]'> Lorem ipsum dolor sit amet  isaylee hic</h1>
                            <p className='text-1xl text-black w-[310px]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci natus velit ratione deserunt eaque deleniti laborum libero, illum perferendis iusto laudantium ea dicta iste minima iure voluptates beatae qui dignissimos? Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eum nulla necessitatibus sapiente quo nobis ab quisquam, quaerat dolor nemo tenetur nostrum, impedit quos natus repellendus deleniti doloribus perspiciatis similique commodi!</p>
                            <Link to="/services"> <a className='cursor-pointer inline-block relative top-10 font-semibold text-amber-400 underline rounded-[20px] transition-transform duration-300 ease-in-out transform hover:scale-110 hover:-translate-y-2 hover:text-amber-500'>Explore Our Services <FaArrowRight className="inline text-amber-400 ml-2 " /> </a> </Link>
                        </div>
                        <div>
                            <ul className='relative top-[-55px] p-10 text-1X1 italic'>
                                <li className='flex p-2 pr-0'><FaCheckCircle className='inline text-amber-400 mt-2 mr-3' />Scooty</li>
                                <li className='flex p-2 pr-0'><FaCheckCircle className='inline text-amber-400 mt-2 mr-3' />Ford Mustang</li>
                                <li className='flex p-2 pr-0'><FaCheckCircle className='inline text-amber-400 mt-2 mr-3' />Red Postbox</li>
                                <li className='flex p-2 pr-0'><FaCheckCircle className='inline text-amber-400 mt-2 mr-3' />Coca Cola 1</li>
                                <li className='flex p-2 pr-0'><FaCheckCircle className='inline text-amber-400 mt-2 mr-3' />Ferrari Black & Red</li>
                                <li className='flex p-2 pr-0'><FaCheckCircle className='inline text-amber-400 mt-2 mr-3' />Ferrari Blue</li>
                                <li className='flex p-2 pr-0'><FaCheckCircle className='inline text-amber-400 mt-2 mr-3' />Leica Store</li>
                                <li className='flex p-2 pr-0'><FaCheckCircle className='inline text-amber-400 mt-2 mr-3' />Black Coffee</li>
                                <li className='flex p-2 pr-0'><FaCheckCircle className='inline text-amber-400 mt-2 mr-3' />Flip Lighter</li>
                            </ul>
                        </div>
                    </motion.div>

                    <motion.div
                        className='relative top-[-55px] right-20 bg-indigo-950 rounded-2xl w-[420px] p-10 shadow-lg'
                        initial={{ opacity: 0, y: 100, x: 50 }}
                        whileInView={{ opacity: 1, y: 0, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <h1 className='relative bottom-5 flex gap-12 font-semibold text-2xl text-amber-400 w-[370px]'> Lorem ipsum dolor sit amet  isaylee hic</h1>
                        <p className=' text-white'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ab nemo consequatur corrupti vero incidunt. Repellendus atque velit, necessitatibus, optio dolorum tenetur, placeat consequatur voluptas nostrum eius suscipit delectus unde expedita! Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quo minima aperiam, sequi provident inventore id veniam aspernatur excepturi alias nulla.</p>
                        <a className='relative top-12 font-semibold text-white text-2xl flex items-center gap-2'><FaPhoneAlt className='cursor-pointer text-amber-400' />0331-52334567</a>
                    </motion.div>
                </div>
            </section>

            {/* Modern_technology */}
            <Modern_technology />

            {/* Ourservices */}
            <section>
                <Ourservices />

            </section>

            {/* Transformation Gallery Carousel */}
            <section className="py-16 px-10 bg-white -mt-150">
                <div className="max-w-7xl mx-auto text-center">
                    {/* Heading Section */}
                    <h1 className="text-4xl text-amber-400 font-bold italic mb-2">Transformation Gallery</h1>

                    {/* Decorative Line */}
                    <div className="flex justify-center items-center ">
                        <hr className='border-t-5 rounded-full w-1.5 border-amber-400 mt-5 mb-3 relative right-5'></hr>
                        <hr className='border-t-5 rounded-full w-1.5 border-amber-400 mt-5 mb-3 relative right-3'></hr>
                        <hr className='border-t-5 rounded-full w-1.5 border-amber-400 mt-5 mb-3 relative right-1'></hr>
                        <hr className='border-t-5 rounded-full w-25 border-amber-400 mt-5 mb-3 relative left-'></hr>
                    </div>

                    <h2 className="text-5xl text-black font-bold italic mb-4">
                        See the Stunning Results
                    </h2>

                    <p className="font-medium text-gray-700 max-w-2xl mx-auto mb-10">Where Precision Meets Beauty</p>

                    {/* Swiper Section */}
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        spaceBetween={20}
                        slidesPerView={3}
                        navigation
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 2500, disableOnInteraction: false }}
                        loop={true}
                        className="rounded-xl"
                    >
                        {[
                            "https://images.pexels.com/photos/2878375/pexels-photo-2878375.jpeg",
                            "https://images.pexels.com/photos/1171039/pexels-photo-1171039.jpeg",
                            "https://images.pexels.com/photos/2661256/pexels-photo-2661256.jpeg",
                            "https://images.pexels.com/photos/15033214/pexels-photo-15033214.jpeg",
                        ].map((src, index) => (
                            <SwiperSlide key={index}>
                                <img
                                    src={src}
                                    alt={`Slide ${index + 1}`}
                                    className="w-full h-[400px] object-cover rounded-lg"
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                {/* Swiper Button Custom Colors */}
                <style>
                    {`
                        .swiper-button-next,
                        .swiper-button-prev {
                            color: #f59e0b !important; /* Amber 500 */
                        }
                        .swiper-button-next:hover,
                        .swiper-button-prev:hover {
                            color: #fbbf24 !important; /* Amber 400 on hover */
                        }
                    `}
                </style>
            </section>

            {/* Testimonials */}
            <section>
                <Testimonials />
            </section>


            {/* Promosection */}
            <section>
                <PromoSection />
            </section>
        </div >
    )
}

export default Herosection
