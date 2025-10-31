import React from 'react'
import { motion } from "framer-motion";
import { LiaStethoscopeSolid } from "react-icons/lia";
import { FaPhoneAlt, FaArrowRight, FaHandHoldingUsd, FaCheckCircle, FaPhone, FaWhatsapp } from 'react-icons/fa';
import { FaUserDoctor } from "react-icons/fa6";
import { Link } from 'react-router-dom';

function Modern_technology() {
    return (
        <div>
            {/* About The Royal Skin Aesthetics Clinic */}
            <section className='flex justify-between'>
                <div className='relative left-30 w-[450px]'>
                    <motion.p
                        className='text-amber-400 font-semibold'
                        initial={{ opacity: 0, x: -60 }}          // starts 60px to the left
                        whileInView={{ opacity: 1, x: 0 }}       // moves to its original position
                        transition={{ duration: 0.8, ease: "easeOut" }} // smooth animation
                        viewport={{ once: true }}
                    >
                        Lorem ipsum dolor sit amet
                    </motion.p>
                    <h1 className='text-4xl font-bold pb-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta, in.</h1>
                    <p className='pb-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae quibusdam sunt vel quis inventore saepe cumque, minus consectetur dignissimos, possimus praesentium architecto esse exercitationem labore dolores ullam alias eius in!</p>
                    <div className='flex justify-between gap-10 pb-5'>
                        <div className='text-amber-400 font-semibold text-5xl bg-white shadow-lg rounded-[10px] h-20 w-20 p-5 hover:bg-black transition-transform duration-300 ease-in-out transform hover:-translate-y-1'><LiaStethoscopeSolid /></div>
                        <div>
                            <h2 className='text-amber-400'>Modern Technology</h2>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum ex obcaecati laudantium similique assumenda voluptas, ipsa voluptates optio totam fugit soluta, sit facilis in </p>
                        </div>
                    </div>
                    <div className='flex justify-between gap-10 pb-5'>
                        <div className='text-amber-400 font-semibold text-5xl bg-white shadow-lg rounded-[10px] h-20 w-20 p-4 hover:bg-black transition-transform duration-300 ease-in-out transform hover:-translate-y-1'><FaHandHoldingUsd /></div>
                        <div>
                            <h2 className='text-amber-400'>Affodable Pricing</h2>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum ex obcaecati laudantium similique assumenda voluptas, ipsa voluptates optio totam fugit soluta, sit facilis in </p>
                        </div>
                    </div>
                    <div className='flex justify-between gap-10 pb-10'>
                        <div className='text-amber-400 font-semibold text-5xl bg-white shadow-lg rounded-[10px] h-20 w-20 p-4 hover:bg-black transition-transform duration-300 ease-in-out transform hover:-translate-y-1'><FaUserDoctor /></div>
                        <div>
                            <h2 className='text-amber-400'>Certified Doctor</h2>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum ex obcaecati laudantium similique assumenda voluptas, ipsa voluptates optio totam fugit soluta, sit facilis in </p>
                        </div>
                    </div>
                    <Link to="/about"> <button className='cursor-pointer font-semibold text-white bg-amber-400 underline rounded-4xl h-10 w-[200px] p-1'>More About us</button> </Link>
                </div>
                <div className='justify-between relative right-20'>
                    <motion.img
                        src="https://images.pexels.com/photos/3158136/pexels-photo-3158136.jpeg"
                        alt="Logo"
                        className="h-120 w-65 px-0 py-0 rounded-2xl relative right-1 top-13"
                        initial={{ opacity: 0, y: 60, }}           // starts lower and right
                        whileInView={{ opacity: 1, y: 0, x: 0 }}         // ends at original position
                        transition={{ duration: 0.8, ease: "easeOut" }}  // smooth animation
                        viewport={{ once: true }}                         // animates only once
                    />
                    <motion.img
                        src="https://images.pexels.com/photos/899786/pexels-photo-899786.jpeg"
                        alt="Logo"
                        className="h-120 w-75 px-0 py-0 rounded-2xl relative left-75 top-[-430px]"
                        initial={{ opacity: 0, y: -60, }}           // starts lower and right
                        whileInView={{ opacity: 1, y: 0, x: 0 }}         // ends at original position
                        transition={{ duration: 0.8, ease: "easeOut" }}  // smooth animation
                        viewport={{ once: true }}
                    />
                    <motion.img
                        src="https://images.pexels.com/photos/57409/ford-mustang-stallion-red-57409.jpeg"
                        alt="Logo"
                        className="h-60 w-150 px-0 py-0 rounded-2xl relative right-0 top-[-340px]"
                        initial={{ opacity: 0, x: 60, }}           // starts lower and right
                        whileInView={{ opacity: 1, y: 0, x: 0 }}         // ends at original position
                        transition={{ duration: 0.8, ease: "easeOut" }}  // smooth animation
                        viewport={{ once: true }}
                    />
                </div>
            </section>

        </div>
    )
}

export default Modern_technology
