import React, { useState } from 'react'
import { FaRegClock, FaChevronRight } from "react-icons/fa";
import Fixedicons from './Fixedicons';
import { motion } from "framer-motion";


function Appointment() {


  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(formData);
    alert("Appointment booked successfully!");
  }


  return (
    <div>

      {/* Fixedicons */}
      <section>
        <Fixedicons />
      </section>



      <section>
        <div className='px-30 py-48 bg-cover bg-center bg-no-repeat h-100' style={{ backgroundImage: "url('https://images.pexels.com/photos/5987947/pexels-photo-5987947.jpeg')" }}>
          <h1 className='relative top-5 flex font-semibold text-5xl text-white'> Book An Appointment
            <i className='font-semibold text-white text-3xl ml-80'>Home</i> <FaChevronRight className='text-amber-400 text-2xl ml-10 mt-2' /> <i className='font-semibold text-white text-3xl ml-15'>Book An Appointment</i>
          </h1>
        </div>
      </section>

      <section>
        <div className='flex justify-between gap-10 m-20'>
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md "
          >
            <h2 className="text-2xl font-semibold text-center mb-6">Book An Appointment</h2>
            <p className='italic font-semibold text-center mb-6'>Enhance your beauty—book your appointment at The Royal Aesthetics today!.</p>

            {/* Name */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Name</label>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400"
                required
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400"
                required
              />
            </div>

            {/* Phone */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400"
                required
              />
            </div>

            {/* Services */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Services</label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400"
                required
              >
                <option value="">Select Service</option>
                <option value="Laser Hair Reduction">Scooty</option>
                <option value="Facial Treatment">Ford Mustang</option>
                <option value="Skin Care Consultation">Red Postbox</option>
                <option value="Skin Care Consultation">Coca Cola 1</option>
                <option value="Skin Care Consultation">Coca Cola 2</option>
                <option value="Skin Care Consultation">Coca Cola 3</option>
                <option value="Skin Care Consultation">Ferrari Black & Red</option>
                <option value="Skin Care Consultation">Ferrari Blue</option>
                <option value="Skin Care Consultation">Ferrari Red</option>
                <option value="Skin Care Consultation">Leica Store</option>
                <option value="Skin Care Consultation">Black Coffee</option>
                <option value="Skin Care Consultation">Flip Lighter</option>
              </select>
            </div>

            {/* Date */}
            <div className="mb-6">
              <label className="block text-gray-700 mb-1">Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-400"
                required
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-amber-400 hover:bg-amber-500 text-white font-semibold py-3 rounded-full transition"
            >
              Book An Appointment
            </button>
          </form>

          <div>
            <div className='w-150'>
              <motion.h3
                className='text-amber-600 text-2xl font-semibold italic pt-15 pb-6'
                initial={{ opacity: 0, x: 60 }}          // starts 60px to the left
                whileInView={{ opacity: 1, x: 0 }}       // moves to its original position
                transition={{ duration: 0.8, ease: "easeOut" }} // smooth animation
                viewport={{ once: true }}
              >
                Ready to take the next step?
              </motion.h3>
              <h1 className='font-bold text-4xl pb-5'>Make an Appointment at Loose Tea Leaves</h1>
              <p className='italic '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat alias eos autem iusto sapiente debitis temporibus odit quibusdam amet fuga earum quasi sit aliquam corporis nisi beatae, vero eum? Accusantium!Lorem</p>
              <h1 className='text-2xl font-bold pt-5 pb-5'>Opening Hours</h1>
              <ul className='flex justify-between'>
                <li className='flex gap-2 pb-3'>Monday - Sunday</li>
                <li className='flex gap-2 pb-3'><FaRegClock className='mt-1 text-amber-400' />9am-5pm</li>
              </ul>
            </div>
          </div>

        </div>
      </section>
    </div>
  )
}

export default Appointment
