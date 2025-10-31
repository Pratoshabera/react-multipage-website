import React from 'react'
import { Link } from 'react-router-dom';
import { FaChevronRight } from "react-icons/fa";
import PromoSection from './PromoSection';

function Ferrarib() {
    return (
        <div>
            <section>
                <div className='px-30 py-48 bg-cover bg-center bg-no-repeat ' style={{ backgroundImage: "url('https://images.pexels.com/photos/13528216/pexels-photo-13528216.jpeg')" }}>
                    <h1 className='relative top-5 flex font-semibold text-5xl text-white'> Ferrari Black & Red
                        <i className='font-semibold text-white text-3xl ml-120'>Home</i> <FaChevronRight className='text-amber-400 text-2xl ml-10 mt-2' /> <i className='font-semibold text-white text-3xl ml-15'>Ferrari Black & Red</i>
                    </h1>
                </div>
            </section>
            <section className='place-items-center p-10'>
                <h1 className='relative top-5 flex font-semibold text-3xl text-amber-400 pb-3'>Lorem ipsum dolor sit amet consectetur</h1>
                <p className='relative top-5 flex font-semibold text-2xl text-black pb-3'>Lorem ipsum dolor sit amet consectetur</p>
                <p className='relative top-5 flex text-center text-1xl text-black pb-5'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellendus, eius accusamus, labore maxime quo reiciendis veritatis nisi saepe placeat, facilis beatae fuga deserunt molestias esse eveniet illo. Laudantium, ab rem. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quo harum alias molestias iure earum minus dignissimos explicabo necessitatibus qui maxime, eum pariatur architecto dicta doloribus fuga. Optio dolorum at ab?</p>
                <p className='relative top-5 flex text-center text-1xl text-black pb-20'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque velit eligendi, distinctio vero assumenda quod debitis sint perferendis magnam blanditiis repudiandae pariatur quam recusandae ducimus labore nisi nemo dolor vitae.</p>
                <img src=" https://images.pexels.com/photos/13528216/pexels-photo-13528216.jpeg" alt="Logo" className="h-150 w-200 px-0 py-0 rounded-2xl" />
            </section>
            <section>
                <h1 className='relative top-5 flex font-bold text-3xl text-black pt-10 p-8'>Lorem ipsum dolor sit amet consectetur</h1>
                <p className='relative top-5 flex text-1xl text-black pt-0 p-8 mb-8'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellendus, eius accusamus, labore maxime quo reiciendis veritatis nisi saepe placeat, facilis beatae fuga deserunt molestias esse eveniet illo. Laudantium, ab rem. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quo harum alias molestias iure earum minus dignissimos explicabo necessitatibus qui maxime, eum pariatur architecto dicta doloribus fuga. Optio dolorum at ab?</p>
            </section>

            {/* PromoSection */}
            <section className='mb-5'>
                <PromoSection/>
            </section>
        </div>
    )
}

export default Ferrarib
