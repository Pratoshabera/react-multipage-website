import React from 'react'
import Slider from "react-slick";
import {
  FaChevronLeft,
  FaChevronRight,
  FaPhoneAlt,
  FaArrowRight,
  FaHandHoldingUsd,
  FaCheckCircle,
  FaUserMd,
} from "react-icons/fa";
import { LiaStethoscopeSolid } from "react-icons/lia";

function Home() {
  return (
    <div>
      function PrevArrow(props) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-2"
      aria-label="Previous"
    >
      <FaChevronLeft className="text-amber-400 text-2xl" />
    </button>
  );
}
function NextArrow(props) {
  const { onClick } = props;
  return (
    <button
      onClick={onClick}
      className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-2"
      aria-label="Next"
    >
      <FaChevronRight className="text-amber-400 text-2xl" />
    </button>
  );
}

/* ---------------------- Gallery carousel component --------------------- */
function GalleryCarousel() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  const images = [
    "https://images.pexels.com/photos/2014770/pexels-photo-2014770.jpeg",
    "https://images.pexels.com/photos/1980943/pexels-photo-1980943.jpeg",
    "https://images.pexels.com/photos/301884/pexels-photo-301884.jpeg",
    "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
  ];

  return (
    <section className="py-16 text-center bg-white">
      <h2 className="text-4xl font-bold text-amber-400 mb-2">
        Transformation Gallery
      </h2>
      <p className="text-gray-700">See the Stunning Results</p>
      <p className="text-gray-500 mb-8">Where Precision Meets Beauty</p>

      <div className="mx-auto max-w-6xl relative">
        <Slider {...settings}>
          {images.map((url, i) => (
            <div key={i} className="px-3">
              <img
                src={url}
                alt={`Gallery ${i}`}
                className="rounded-2xl shadow-lg w-full h-[300px] object-cover"
              />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

/* -------------------- Testimonials carousel component ------------------- */
function TestimonialsCarousel() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [{ breakpoint: 1024, settings: { slidesToShow: 1 } }],
  };

  const testimonials = [
    {
      text: `Assalam o alaikum! Client review time:
I got 2 IVs for immunity boosters!
I have noticed a significant smoothness in my skin. My tone and texture improved.`,
      img: "https://images.pexels.com/photos/3764014/pexels-photo-3764014.jpeg",
      time: "4:31 PM",
    },
    {
      text: `AoA Dr. Maimoona, hope you're fine. I wanted to update you about my PRP post-treatment. Feeling great Alhamdulillah, satisfied from your treatment!`,
      img: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
      time: "9:01 PM",
    },
  ];

  return (
    <section className="py-16 text-center bg-white">
      <h2 className="text-4xl font-bold text-amber-400 mb-2">Testimonials</h2>
      <p className="text-gray-700">What Our Clients Say</p>
      <p className="text-gray-500 mb-8">
        Discover firsthand testimonials from our satisfied clients.
      </p>

      <div className="mx-auto max-w-6xl">
        <Slider {...settings}>
          {testimonials.map((t, i) => (
            <div key={i} className="px-4">
              <div className="bg-white shadow-lg rounded-2xl p-6 text-left border border-gray-100">
                <p className="text-gray-700 italic mb-4 whitespace-pre-line">
                  {t.text}
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={t.img}
                    alt="Client"
                    className="w-20 h-20 object-cover rounded-xl"
                  />
                  <span className="text-gray-500 text-sm">{t.time}</span>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

/* --------------------------- Main component ---------------------------- */
function Home() {
  return (
    <div>
      {/* ---------- Top hero section ---------- */}
      <section>
        <div
          className="px-30 py-48 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/34378044/pexels-photo-34378044.jpeg')",
          }}
        >
          <h1 className="relative bottom-5 flex gap-12 font-semibold text-5xl text-amber-400">
            Redefining Skin Care in F7-Islamabad
          </h1>
          <p className="font-semibold text-white">
            At The Royal Skin Aesthetics Clinic in F7, Islamabad, we are
            committed to offering advanced, personalized skin care treatments
            that celebrate and enhance your natural beauty. Our mission is to
            help you feel confident and comfortable in your own skin by
            providing tailored solutions designed to meet your unique needs.
            Experience a new level of skin care excellence, right here in
            Islamabad.
          </p>
          <button className="relative top-15 h-10 w-[200px] bg-amber-400 font-semibold text-white rounded-[20px] p-1">
            Explore Our Services
          </button>
        </div>

        {/* ---------- two card columns ---------- */}
        <div className="flex justify-between gap-5">
          <div className="relative top-[-55px] left-30 bg-white rounded-2xl w-[651px] p-10 flex justify-between shadow-lg">
            <div>
              <h1 className="relative bottom-5 flex gap-12 font-semibold text-3xl text-amber-400 w-[315px]">
                Redefining Skin Care in F7-Islamabad
              </h1>
              <p className="text-1xl text-black w-[310px]">
                At The Royal Skin Aesthetics Clinic in F7, Islamabad, we are
                committed to offering advanced, personalized skin care treatments
                that celebrate and enhance your natural beauty. Our mission is
                to help you feel confident and comfortable in your own skin by
                providing tailored solutions designed to meet your unique
                needs. Experience a new level of skin care excellence, right
                here in Islamabad.
              </p>
              <a className="relative top-10 font-semibold text-amber-400 underline rounded-[20px] flex items-center gap-2">
                Explore Our Services <FaArrowRight className="inline text-amber-400 ml-2" />
              </a>
            </div>

            <div>
              <ul className="relative top-[-55px] p-10 italic">
                {[
                  "Laser hair reduction",
                  "PRP Face and Scar",
                  "Exosomes",
                  "Botox",
                  "Fillers",
                  "Mesotherapy",
                  "Hydrafacial",
                  "Hydratherapy",
                  "Chemical peels",
                ].map((item, idx) => (
                  <li key={idx} className="flex p-2 pr-0 items-start">
                    <FaCheckCircle className="inline text-emerald-600 mt-1 mr-3" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative top-[-55px] right-20 bg-indigo-950 rounded-2xl w-[400px] p-10 shadow-lg">
            <h1 className="relative bottom-5 flex gap-12 font-semibold text-2xl text-amber-400 w-[370px]">
              Redefining Skin Care in F7-Islamabad
            </h1>
            <p className="text-white">
              At The Royal Skin Aesthetics Clinic in F7, Islamabad, we are
              committed to offering advanced, personalized skin care treatments
              that celebrate and enhance your natural beauty. Our mission is to
              help you feel confident and comfortable in your own skin by
              providing tailored solutions designed to meet your unique needs.
            </p>
            <a className="relative top-12 font-semibold text-amber-400 text-2xl flex items-center gap-2">
              <FaPhoneAlt className="text-amber-400" />
              0331-52334567
            </a>
          </div>
        </div>
      </section>

      {/* ---------- info + small cards ---------- */}
      <section className="flex justify-between">
        <div className="relative left-30 w-[450px]">
          <p className="text-amber-400 font-semibold">Lorem ipsum dolor sit amet</p>
          <h1 className="text-4xl font-bold pb-2">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dicta, in.
          </h1>
          <p className="pb-10">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae
            quibusdam sunt vel quis inventore saepe cumque, minus consectetur
            dignissimos, possimus praesentium architecto esse exercitationem
            labore dolores ullam alias eius in!
          </p>

          <div className="flex justify-between gap-10 pb-5">
            <div className="text-amber-400 font-semibold text-5xl bg-white shadow-lg rounded-[10px] h-20 w-20 p-5">
              <LiaStethoscopeSolid />
            </div>
            <div>
              <h2 className="text-amber-400">Modern Technology</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum
                ex obcaecati laudantium similique assumenda voluptas, ipsa
                voluptates optio totam fugit soluta, sit facilis in
              </p>
            </div>
          </div>

          <div className="flex justify-between gap-10 pb-5">
            <div className="text-amber-400 font-semibold text-5xl bg-white shadow-lg rounded-[10px] h-20 w-20 p-5">
              <FaHandHoldingUsd />
            </div>
            <div>
              <h2 className="text-amber-400">Affordable Pricing</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum
                ex obcaecati laudantium similique assumenda voluptas, ipsa
                voluptates optio totam fugit soluta, sit facilis in
              </p>
            </div>
          </div>

          <div className="flex justify-between gap-10 pb-10">
            <div className="text-amber-400 font-semibold text-5xl bg-white shadow-lg rounded-[10px] h-20 w-20 p-5">
              <FaUserMd />
            </div>
            <div>
              <h2 className="text-amber-400">Certified Doctor</h2>
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum
                ex obcaecati laudantium similique assumenda voluptas.
              </p>
            </div>
          </div>

          <button className="font-semibold text-white bg-amber-400 underline rounded-4xl h-10 w-[200px] p-1">
            More About us
          </button>
        </div>

        <div className="justify-between relative right-20">
          <img
            src="https://images.pexels.com/photos/3158136/pexels-photo-3158136.jpeg"
            alt="Logo"
            className="h-120 w-65 px-0 py-0 rounded-2xl relative right-1 top-13"
          />
          <img
            src="https://images.pexels.com/photos/899786/pexels-photo-899786.jpeg"
            alt="Logo"
            className="h-120 w-75 px-0 py-0 rounded-2xl relative left-75 top-[-430px]"
          />
          <img
            src="https://images.pexels.com/photos/57409/ford-mustang-stallion-red-57409.jpeg"
            alt="Logo"
            className="h-60 w-150 px-0 py-0 rounded-2xl relative right-0 top-[-340px]"
          />
        </div>
      </section>

      {/* ---------- Services / cards repeated (kept similar to your markup) ---------- */}
      <section>
        {/* ... your existing service grid markup ... (left unchanged) */}
        {/* After your service markup, render the carousels */}
      </section>

      {/* ---------- Carousels ---------- */}
      <GalleryCarousel />
      <TestimonialsCarousel />
    </div>
  );
}

export default Home;
      
    </div>
  )
}

export default Home
