import React from 'react'
import { FaChevronRight } from "react-icons/fa";
import PromoSection from './PromoSection';
import Testimonials from './Testimonials';
import Ourservices from './Ourservices';
import Fixedicons from './Fixedicons';

function Services() {
  return (
    <div>

      {/* Fixedicons */}
      <section>
        <Fixedicons/>
      </section>


      <section>
        <div className='px-30 py-48 bg-cover bg-center bg-no-repeat h-100' style={{ backgroundImage: "url('https://images.pexels.com/photos/5987947/pexels-photo-5987947.jpeg')" }}>
          <h1 className='relative top-5 flex font-semibold text-5xl text-white'> Services
            <i className='font-semibold text-white text-3xl ml-110'>Home</i> <FaChevronRight className='text-amber-400 text-2xl ml-10 mt-2 z-50' /> <i className='font-semibold text-white text-3xl ml-15'>Services</i>
          </h1>
        </div>
      </section>

      {/* Ourservices */}
      <section className='mt-70 -mb-130'>
        <Ourservices />
      </section>

      {/* Testimonials */}
      <section className='mt-10 mb-10'>
        <Testimonials />
      </section>

      {/* Promosection */}
      <section className='mb-10'>
        <PromoSection />
      </section>
    </div>
  )
}

export default Services
