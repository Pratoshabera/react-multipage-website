import React from 'react'
import { FaChevronRight } from "react-icons/fa";
import { useParams } from 'react-router-dom'
import PromoSection from './PromoSection';
import Modern_technology from './Modern_technology';
import Fixedicons from './Fixedicons';
import { motion } from "framer-motion";

function About() {
  const { myid } = useParams()
  return (
    <div>

      {/* Fixedicons */}
      <section>
        <Fixedicons/>
      </section>


      {/* bg-image */}
      <section>
        <div className='px-30 py-48 bg-cover bg-center bg-no-repeat ' style={{ backgroundImage: "url('https://images.pexels.com/photos/5782661/pexels-photo-5782661.jpeg')" }}>
          <h1 className='relative top-5 flex font-semibold text-5xl text-white'> About
            <i className='font-semibold text-white text-3xl ml-150'>Home</i> <FaChevronRight className='text-amber-400 text-2xl ml-10 mt-2' /> <i className='font-semibold text-white text-3xl ml-15'>About</i>
          </h1>
        </div>
      </section>

      {/* Moder_technology */}
      <section className='mt-20'>
        <Modern_technology />
      </section>


      {/* Dr. Maimoona Doraiz */}
      <section className='-mt-60'>
        <h1 className='text-center text-5xl font-bold text-black relative top-15'>Covered Model</h1>
        <div className='flex justify-between gap-15 p-3 m-20'>
          <div className='bg-white shadow-lg w-120 h- place-items-center p-10 pb-1 rounded-md relative overflow-hidden group'>
            <img src="https://images.pexels.com/photos/32838299/pexels-photo-32838299.jpeg" alt="Logo" className="h-110 w-100 px-0 py-0 rounded-2xl" />
            <div className="absolute inset-0 bg-gray-300/60 translate-y-full group-hover:translate-y-0 transition-all duration-500 ease-in-out"></div>
            <div className='bg-amber-400 text-center rounded-md p-1 relative -top-10'>
              <h1 className='text-2xl font-bold text-white'>Covered Model</h1>
              <h1 className=' text-white'>Lorem ipsum dolor sit amet consectetur.</h1>
            </div>
          </div>
          <div className='w-170'>
            <h1 className='text-3xl font-bold text-black'>Artistic Portrait of Covered Model</h1>
            <p className=' font-normal text-black'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates nam, natus, possimus voluptas est placeat molestias in ab dolor illo doloremque earum consectetur pariatur.</p>
            <h1 className='text-3xl font-bold text-black pt-10'>Portrait of Covered Model</h1>
            <p className=' font-normal text-black'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates nam, natus, possimus voluptas est placeat molestias.</p>
            <ul className='pt-10 p-5 pb-1 list-disc'>
              <li className='pb-1.5'><b>Lorem ipsum dolor sit</b>- amet consectetur adipisicing elit. Nisi, suscipit eveniet sed desei.</li>
              <li className='pb-1.5'><b>Lorem ipsum dolor sit</b>- amet consectetur adipisicing elit. Nisi, suscipit eveniet sed desei.</li>
              <li className='pb-1.5'><b>Lorem ipsum dolor sit</b>- amet consectetur adipisicing elit. Nisi, suscipit eveniet sed desei.</li>
              <li className='pb-1.5'><b>Lorem ipsum dolor sit</b>- amet consectetur adipisicing elit. Nisi, suscipit eveniet sed desei.</li>
            </ul>
            <h1 className='text-3xl font-bold text-black pt-3'>Portrait of Model</h1>
            <p className=' font-normal text-black'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates nam, natus, possimus voluptas est placeat molestias. Lorem ipsum dolor sit amet consectetur adipisicing elit. Nam magnam sint ipsam porro aliquam, facilis, voluptate officia labore est temporibus id rem a commodi similique corrupti rerum magni ab dolorem.</p>
            <p className=' font-normal text-black pt-3'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tempora corrupti placeat dolor aut maiores voluptas omnis nam, veritatis eum neque quibusdam laboriosam porro laborum voluptatem recusandae fugit rerum ea velit.</p>
          </div>
        </div>
      </section>

      {/* PromoSection */}
      <section className='mb-5'>
        <PromoSection />
      </section>
    </div>
  )
}

export default About
