import React from 'react'
import { Link } from 'react-router-dom';

function PromoSection() {
    return (
        <div>
            {/* Transform Your Vision into Reality in F7-Islamabad */}
            <section>
                <div className=' place-items-center place-content-center text-center px-30 py-48 bg-cover bg-center bg-no-repeat h-20' style={{ backgroundImage: "url('https://images.pexels.com/photos/33420088/pexels-photo-33420088.jpeg')" }}>
                    <h1 className=' mb-5 font-semibold text-4xl text-amber-400'>Transform Your Vision into Reality in F7-Islamabad </h1>
                    <p className=' mb-5 font-semibold text-white'>Ready to achieve your ideal look? Contact us today and let’s begin your journey to beauty!</p>
                    <Link to="/appointment">
                        <button className=' cursor-pointer h-10 w-[200px] bg-amber-400 font-semibold text-white rounded-[20px] p-1 '>Book an appoinment</button>
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default PromoSection
