import React from 'react'
import Slider from "react-slick";
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaArrowRight, FaHandHoldingUsd, FaCheckCircle, FaPhone, FaWhatsapp } from 'react-icons/fa';
import { LiaStethoscopeSolid } from "react-icons/lia";
import { FaUserDoctor } from "react-icons/fa6";
import { motion } from "framer-motion";

function Ourservices() {


    return (
        <div>
            {/* Our Services */}
            <section className='-mt-50'>
                <div className='flex justify-between gap-5 m-30 mt-0 mb-10'>
                    <div className='pt-4'>
                        <motion.p
                            className='text-amber-400 font-semibold'
                            initial={{ opacity: 0, x: -60 }}          // starts 60px to the left
                            whileInView={{ opacity: 1, x: 0 }}       // moves to its original position
                            transition={{ duration: 0.8, ease: "easeOut" }} // smooth animation
                            viewport={{ once: true }}                 // animates only once per page load
                        >
                            Our Services
                        </motion.p>
                        <h1 className='text-4xl font-bold pb-2'>What Service We Offer</h1>
                    </div>
                    <div>
                        <p className='w-120'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae quibusdam sunt vel quis inventore saepe cumque, minus consectetur dignissimos, possimus praesentium architecto esse exercitationem labore dolores ullam alias eius in!</p>
                    </div>
                    <div className='pt-15'>
                        <Link
                            to="/services"
                            className="relative z-10 cursor-pointer inline-block text-white bg-amber-400 hover:bg-amber-500 font-semibold underline rounded-4xl h-10 w-[150px] p-1 text-center transition duration-200"
                        >
                            View All Services
                        </Link>

                    </div>
                </div>
                <div>
                    <motion.div
                        className='mt-0'
                        initial={{ opacity: 0, y: 80 }}           // starts lower (bottom)
                        whileInView={{ opacity: 1, y: 0 }}        // moves up to original position
                        transition={{ duration: 0.8, ease: "easeOut" }} // smooth animation
                        viewport={{ once: true }}                  // animates only once when in view
                    >
                        <div className='flex justify-between gap-10 ml-30 mr-30'>
                            <img src="https://images.pexels.com/photos/17883746/pexels-photo-17883746.png" alt="Logo" className="h-110 w-90 px-0 py-0 rounded-2xl" />
                            <img src="https://images.pexels.com/photos/9403693/pexels-photo-9403693.jpeg" alt="Logo" className="h-110 w-90 px-0 py-0 rounded-2xl" />
                            <img src="https://images.pexels.com/photos/5308805/pexels-photo-5308805.jpeg" alt="Logo" className="h-110 w-90 px-0 py-0 rounded-2xl" />
                        </div>
                        <div className='flex justify-between gap-10 mt-0 m-40'>
                            <div className='relative top-[-45px] right-5 items-start gap-4 flex justify-between pb-5 rounded-2xl bg-white shadow-lg h- w-80 p-5'>
                                <div className=' font-semibold text-3xl'><LiaStethoscopeSolid /></div>
                                <div>
                                    <h1 className=' flex gap-12 font-semibold text-2xl text-amber-400'> Scooty</h1>
                                    <p className=' text-black '>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
                                    <Link to="/scooty"><a className='cursor-pointer font-semibold text-amber-400 underline rounded-[20px]'>Read More <FaArrowRight className="inline text-amber-400 ml-2" /> </a></Link>
                                </div>
                            </div>
                            <div className='relative top-[-45px] left-1 flex justify-between gap-10 pb-5 rounded-2xl bg-white shadow-lg h- w-80 p-5'>
                                <div className=' font-semibold text-3xl'><LiaStethoscopeSolid /></div>
                                <div>
                                    <h1 className=' flex gap-12 font-semibold text-2xl text-amber-400'> Ford Mustang</h1>
                                    <p className=' text-black '>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
                                    <Link to="/ford"><a className='cursor-pointer font-semibold text-amber-400 underline rounded-[20px]'>Read More <FaArrowRight className="inline text-amber-400 ml-2" /> </a></Link>
                                </div>
                            </div>
                            <div className='relative top-[-45px] left-5 flex justify-between gap-10 pb-5 rounded-2xl bg-white shadow-lg h- w-80 p-5'>
                                <div className=' font-semibold text-3xl'><LiaStethoscopeSolid /></div>
                                <div>
                                    <h1 className=' flex gap-12 font-semibold text-2xl text-amber-400'> Red Postbox</h1>
                                    <p className=' text-black '>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
                                    <Link to="/redpost"><a className='cursor-pointer font-semibold text-amber-400 underline rounded-[20px]'>Read More <FaArrowRight className="inline text-amber-400 ml-2" /> </a></Link>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className='relative top-[-140px]'
                        initial={{ opacity: 0, y: 80 }}           // starts lower (bottom)
                        whileInView={{ opacity: 1, y: 0 }}        // moves up to original position
                        transition={{ duration: 0.8, ease: "easeOut" }} // smooth animation
                        viewport={{ once: true }}                  // animates only once when in view

                    >
                        <div className='flex justify-between gap-10 ml-30 mr-30'>
                            <img src="https://images.pexels.com/photos/31763558/pexels-photo-31763558.jpeg" alt="Logo" className="h-110 w-80 px-0 py-0 rounded-2xl" />
                            <img src="https://images.pexels.com/photos/9423132/pexels-photo-9423132.jpeg" alt="Logo" className="h-110 w-95 px-0 py-0 rounded-2xl" />
                            <img src="https://images.pexels.com/photos/10902846/pexels-photo-10902846.jpeg" alt="Logo" className="h-110 w-95 px-0 py-0 rounded-2xl" />
                        </div>
                        <div className='flex justify-between gap-10 mt-0 m-40'>
                            <div className='relative top-[-45px] right-5 items-start gap-4 flex justify-between pb-5 rounded-2xl bg-white shadow-lg h- w-80 p-5'>
                                <div className=' font-semibold text-3xl'><LiaStethoscopeSolid /></div>
                                <div>
                                    <h1 className=' flex gap-12 font-semibold text-2xl text-amber-400'> Coca Cola 1</h1>
                                    <p className=' text-black '>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
                                    <Link to="/coke1"><a className='cursor-pointer font-semibold text-amber-400 underline rounded-[20px]'>Read More <FaArrowRight className="inline text-amber-400 ml-2" /> </a></Link>
                                </div>
                            </div>
                            <div className='relative top-[-45px] left-1 flex justify-between gap-10 pb-5 rounded-2xl bg-white shadow-lg h- w-80 p-5'>
                                <div className=' font-semibold text-3xl'><LiaStethoscopeSolid /></div>
                                <div>
                                    <h1 className=' flex gap-12 font-semibold text-2xl text-amber-400'> Coca Cola 2</h1>
                                    <p className=' text-black '>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
                                    <Link to="/coke2"><a className='cursor-pointer font-semibold text-amber-400 underline rounded-[20px]'>Read More <FaArrowRight className="inline text-amber-400 ml-2" /> </a></Link>
                                </div>
                            </div>
                            <div className='relative top-[-45px] left-7 flex justify-between gap-10 pb-5 rounded-2xl bg-white shadow-lg h- w-80 p-5'>
                                <div className='cursor-pointer font-semibold text-3xl'><LiaStethoscopeSolid /></div>
                                <div>
                                    <h1 className=' flex gap-12 font-semibold text-2xl text-amber-400'> Coca Cola 3</h1>
                                    <p className=' text-black '>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
                                    <Link to="/coke3"><a className='cursor-pointer font-semibold text-amber-400 underline rounded-[20px]'>Read More <FaArrowRight className="inline text-amber-400 ml-2" /> </a></Link>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className='relative top-[-290px]'
                        initial={{ opacity: 0, y: 80 }}           // starts lower (bottom)
                        whileInView={{ opacity: 1, y: 0 }}        // moves up to original position
                        transition={{ duration: 0.8, ease: "easeOut" }} // smooth animation
                        viewport={{ once: true }}                  // animates only once when in view
                    >
                        <div className='flex justify-between gap-10 ml-30 mr-30'>
                            <img src="https://images.pexels.com/photos/13528216/pexels-photo-13528216.jpeg" alt="Logo" className="h-110 w-82 px-0 py-0 rounded-2xl" />
                            <img src="https://images.pexels.com/photos/4143672/pexels-photo-4143672.jpeg" alt="Logo" className="h-110 w-99 px-0 py-0 rounded-2xl" />
                            <img src="https://images.pexels.com/photos/17461330/pexels-photo-17461330.jpeg" alt="Logo" className="h-110 w-78 px-0 py-0 rounded-2xl" />
                        </div>
                        <div className='flex justify-between gap-10 mt-0 m-40'>
                            <div className='relative top-[-45px] right-5 items-start gap-4 flex justify-between pb-5 rounded-2xl bg-white shadow-lg h- w-80 p-5'>
                                <div className=' font-semibold text-3xl'><LiaStethoscopeSolid /></div>
                                <div>
                                    <h1 className=' flex gap-12 font-semibold text-2xl text-amber-400'> Ferrari Black & Red </h1>
                                    <p className=' text-black '>Lorem ipsum dolor sit amet consectetur adipisicing..</p>
                                    <Link to="/ferrari1"><a className='cursor-pointer font-semibold text-amber-400 underline rounded-[20px]'>Read More <FaArrowRight className="inline text-amber-400 ml-2" /> </a></Link>
                                </div>
                            </div>
                            <div className='relative top-[-45px] left-2 flex justify-between gap-10 pb-5 rounded-2xl bg-white shadow-lg h- w-80 p-5'>
                                <div className=' font-semibold text-3xl'><LiaStethoscopeSolid /></div>
                                <div>
                                    <h1 className=' flex gap-12 font-semibold text-2xl text-amber-400'> Ferrari Blue</h1>
                                    <p className=' text-black '>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
                                    <Link to="/ferrari2"><a className='cursor-pointer font-semibold text-amber-400 underline rounded-[20px]'>Read More <FaArrowRight className="inline text-amber-400 ml-2" /> </a></Link>
                                </div>
                            </div>
                            <div className='relative top-[-45px] left-7 flex justify-between gap-10 pb-5 rounded-2xl bg-white shadow-lg h- w-80 p-5'>
                                <div className='cursor-pointer font-semibold text-3xl'><LiaStethoscopeSolid /></div>
                                <div>
                                    <h1 className=' flex gap-12 font-semibold text-2xl text-amber-400'> Ferrari Red</h1>
                                    <p className=' text-black '>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
                                    <Link to="/ferrari3"><a className='cursor-pointer font-semibold text-amber-400 underline rounded-[20px]'>Read More <FaArrowRight className="inline text-amber-400 ml-2" /> </a></Link>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className='relative top-[-430px]'
                        initial={{ opacity: 0, y: 80 }}           // starts lower (bottom)
                        whileInView={{ opacity: 1, y: 0 }}        // moves up to original position
                        transition={{ duration: 0.8, ease: "easeOut" }} // smooth animation
                        viewport={{ once: true }}                  // animates only once when in view
                    >
                        <div className='flex justify-between gap-10 ml-30 mr-30'>
                            <img src="https://images.pexels.com/photos/16464572/pexels-photo-16464572.jpeg" alt="Logo" className="h-110 w-90 px-0 py-0 rounded-2xl" />
                            <img src="https://images.pexels.com/photos/19896765/pexels-photo-19896765.jpeg" alt="Logo" className="h-110 w-90 px-0 py-0 rounded-2xl" />
                            <img src="https://images.pexels.com/photos/1447253/pexels-photo-1447253.jpeg" alt="Logo" className="h-110 w-78 px-0 py-0 rounded-2xl" />
                        </div>
                        <div className='flex justify-between gap-10 mt-0 m-40'>
                            <div className='relative top-[-45px] right-5 items-start gap-4 flex justify-between pb-5 rounded-2xl bg-white shadow-lg h- w-80 p-5'>
                                <div className=' font-semibold text-3xl'><LiaStethoscopeSolid /></div>
                                <div>
                                    <h1 className=' flex gap-12 font-semibold text-2xl text-amber-400'> Leica Store</h1>
                                    <p className=' text-black '>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
                                    <Link to="/store"><a className='cursor-pointer font-semibold text-amber-400 underline rounded-[20px]'>Read More <FaArrowRight className="inline text-amber-400 ml-2" /> </a></Link>
                                </div>
                            </div>
                            <div className='relative top-[-45px] left-1 flex justify-between gap-10 pb-5 rounded-2xl bg-white shadow-lg h- w-80 p-5'>
                                <div className=' font-semibold text-3xl'><LiaStethoscopeSolid /></div>
                                <div>
                                    <h1 className=' flex gap-12 font-semibold text-2xl text-amber-400'> Black Coffee</h1>
                                    <p className=' text-black '>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
                                    <Link to="/black"><a className='cursor-pointer font-semibold text-amber-400 underline rounded-[20px]'>Read More <FaArrowRight className="inline text-amber-400 ml-2" /> </a></Link>
                                </div>
                            </div>
                            <div className='relative top-[-45px] left-7 flex justify-between gap-10 pb-5 rounded-2xl bg-white shadow-lg h- w-80 p-5'>
                                <div className='cursor-pointer font-semibold text-3xl'><LiaStethoscopeSolid /></div>
                                <div>
                                    <h1 className=' flex gap-12 font-semibold text-2xl text-amber-400'> Flip Lighter</h1>
                                    <p className=' text-black '>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
                                    <Link to="/flip"><a className='cursor-pointer font-semibold text-amber-400 underline rounded-[20px]'>Read More <FaArrowRight className="inline text-amber-400 ml-2" /> </a></Link>
                                </div>
                            </div>
                        </div>
                    </motion.div>
        </div>
            </section >
        </div >
    )
}

export default Ourservices
