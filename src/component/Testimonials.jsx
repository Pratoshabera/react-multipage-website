import React from 'react'
import Slider from "react-slick";

// swiper imports
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

function Testimonials() {
    return (
        <div>
            {/* Testimonials carousel */}
            <section className='place-items-center'>
                <div className="ml-12 mb-5 w-290">
                    <div className='text-center place-items-center p-5 pt-0'>
                        <h1 className='text-4xl text-amber-400 font-bold italic'>Testimonials</h1>
                        <div className='flex gap-3'>
                            <hr className='border-t-5 rounded-full w-1.5 border-amber-400 mt-10 mb-7 '></hr>
                            <hr className='border-t-5 rounded-full w-1.5 border-amber-400 mt-10 mb-7 '></hr>
                            <hr className='border-t-5 rounded-full w-1.5 border-amber-400 mt-10 mb-7 '></hr>
                            <hr className='border-t-5 rounded-full w-25 border-amber-400 mt-10 mb-7 '></hr>
                        </div>
                        <h1 className='text-5xl text-black font-bold italic'>What Our Clients Say</h1>
                        <p className='font-medium mt-7'>Discover firsthand testimonials from our satisfied clients, sharing their experiences and successes with our exceptional services.</p>
                    </div>
                    <Swiper
                        modules={[Navigation, Pagination, Autoplay]}
                        spaceBetween={30}
                        slidesPerView={1}
                        navigation
                        pagination={{ clickable: true }}
                        autoplay={{ delay: 3000 }}
                        loop={true}
                        className="rounded-xl shadow-lg"
                    >
                        <SwiperSlide>
                            <img
                                src="https://images.pexels.com/photos/11909557/pexels-photo-11909557.jpeg"
                                alt="Slide 1"
                                className="w-full h-[500px] object-cover"
                            />
                        </SwiperSlide>

                        <SwiperSlide>
                            <img
                                src="https://images.pexels.com/photos/11909564/pexels-photo-11909564.jpeg"
                                alt="Slide 2"
                                className="w-full h-[500px] object-cover"
                            />
                        </SwiperSlide>

                        <SwiperSlide>
                            <img
                                src="https://images.pexels.com/photos/12780601/pexels-photo-12780601.jpeg"
                                alt="Slide 3"
                                className="w-full h-[500px] object-cover"
                            />
                        </SwiperSlide>
                    </Swiper>
                </div>
            </section>
        </div>
    )
}

export default Testimonials
