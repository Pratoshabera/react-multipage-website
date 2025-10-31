import React, { useState } from 'react'
import { LiaEnvelopeOpenTextSolid } from "react-icons/lia";
import { GiClockwork } from "react-icons/gi";
import { FiPhone } from "react-icons/fi";
import { IoMailOpenOutline } from "react-icons/io5";
import { FaLocationArrow, FaCircle } from "react-icons/fa";
import Fixedicons from './Fixedicons';


function Contact() {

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
        <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d2421.59344038463!2d88.43484160799773!3d22.574539107457387!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1761675335822!5m2!1sen!2sin" style={{ width: "100%", height: "350px" }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
        <div className='flex justify-between gap-10 mr-20 ml-20'>
          <div className='w-150'>
            <h3 className='text-amber-600 text-2xl font-semibold italic pt-15 pb-6'>Get in Touch</h3>
            <h1 className='font-bold text-4xl pb-5'>Contact Us To Get Better Information</h1>
            <p className='italic '>Get in touch for accurate insights and personalized solutions. Your journey to relief begins with a simple click or call. Contact us today!</p>
            <div className='flex pt-8 gap-15'>
              <ul>
                <li className='rounded-md bg-amber-400 text-white text-5xl w-14 h-14 p-1'><LiaEnvelopeOpenTextSolid /></li>
                <li className='text-2xl font-bold pt-5 pb-5'>Get Consultation</li>
                <li className='flex gap-2 pb-3'><FiPhone className='mt-1 text-amber-400' />0331-5130307</li>
                <li className='flex gap-2 pb-3'><FaLocationArrow className='mt-1 text-amber-400' />House No 17A street 31 F7/1 Islamabad</li>
                <li className='flex gap-2 pb-3'><IoMailOpenOutline className='mt-1 text-amber-400' />Drmoaimoona.doraiz@gmail.com</li>
              </ul>
              <ul>
                <li className='rounded-md bg-amber-400 text-white text-5xl w-14 h-14 p-1'><GiClockwork /></li>
                <li className='text-2xl font-bold pt-5 pb-5'>Open Hours</li>
                <li className='flex gap-2 pb-3'><FaCircle className='mt-1 text-amber-400' />Monday - Sunday</li>
                <li className='flex gap-2 pb-3'><FaCircle className='mt-1 text-amber-400' />9am-5pm</li>
              </ul>
            </div>
          </div>


          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md relative -top-20"
          >
            <h2 className="text-2xl font-semibold text-center mb-6">Contact Us</h2>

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
        </div>
      </section>
    </div>
  )
}

export default Contact
