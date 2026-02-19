"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [show, setShow] = useState(false);

  useEffect(() => {
  requestAnimationFrame(() => setShow(true));
}, []);


  return (
   <section className="relative min-h-[100vh]  pt-[100px] sm:pb-[20px] flex  flex-col items-center justify-center md:flex-row bg-transparent overflow-hidden">

      {/* Background Mask Image */}
     <div
  className={`relative overflow-hidden transition-all duration-400 will-change-transform -translate-x-[9%] lg:-translate-x-[28%] ${
    show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
  }`}
  style={{
    width: "39%",            // w-[37vw] → 37% of parent
    height: "99%",           // h-[100vh] → 100% of parent
    
    borderTopLeftRadius: "50% 40%",
    borderTopRightRadius: "50% 40%",
  }}
>
  <img
    src="/img/Top_image.webp"
    alt="hero"
    className={`w-full h-full object-cover `}
  />
</div>



      {/* Content */}
      <div className="relative z-10 text-center translate-y-10 sm:translate-y-1 md:-translate-y-12">
        <h1
  className={`title text-4xl sm:text-5xl md:text-6xl lg:text-[73px] 
    font-semibold leading-tight sm:leading-snug md:leading-[76px] 
    transition-all duration-700 delay-200 ${
      show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
    }`}
>
  Live your life <br /> in full bloom
</h1>


      <p
  className={`title mt-4 text-gray-600 text-base sm:text-lg md:text-[19px] 
    transition-all duration-700 delay-300 ${
      show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    }`}
>
  Therapy for Adults in Minneapolis, MN.
</p>


        <button
          className={`group title inline-flex items-center mt-4 px-6 py-3 border border-black  text-[14px] tracking-wide hover:bg-black transistion-color hover:text-white transition-colors duration-100
 transition-all duration-700 delay-500 ${
            show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          CONNECT WITH ME  <div className="flex items-center"><span className={`ml-2 relative w-4 h-0.5 bg-black group-hover:bg-white transition-colors duration-800
 inline-block`}>
    <span className={`absolute right-0 top-[-3px] w-2 h-2 border-t-2 border-r-2 border-black transition-colors duration-800
 group-hover:border-white rotate-45`}></span>
  </span></div>
        </button>
      </div>
    </section>
  );
}
