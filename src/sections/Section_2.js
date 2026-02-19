"use client";

import { useEffect, useRef, useState } from "react";


export default function Section_2() {
  const ref = useRef(null);
const [visible, setVisible] = useState(false);

useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect(); // once only
      }
    },
    { threshold: 0.3 } // 30% visible par trigger
  );

  if (ref.current) observer.observe(ref.current);

  return () => observer.disconnect();
}, []);

  return (
    <section  ref={ref} className="relative  lg:h-[100vh] flex flex-col bg-[#e5e0da] md:flex-row justify-between   overflow-hidden">
     
      {/* Text */}
      <div className=" order-2 md:order-1 max-w-2xl h-[50vh] lg:h-[100vh] relative flex flex-col md:justify-center  items-left ">
        <h2
          className={`title text-3xl lg:text-[49px] px-12 md:px-12 leading-[54px] py-5 md:py-0 justify-between transition-all duration-900 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Live a fulfilling life.
        </h2>

        <p
          className={`Nav_link mt-1 lg:mt-4 text-black lg:text-[#223614] text-[14px] md:text-[19px] leading-[28px] md:leading-[31px] py-0 px-12 md:px-12  md:pt-10 transition-all duration-900 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Life can be challenging—especially when you're trying to balance your
          personal and professional life.
        </p>

        <p
          className={`Nav_link mt-2 text-black md:text-[#223614] text-[14px] md:text-[19px] leading-[28px] md:leading-[31px] px-12 md:px-12 transition-all duration-900 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          It's easy to feel like you're alone in facing these challenges, but I
          want you to know that I'm here to help.
        </p>

        {/* Button */}
        <div
          className={`absolute bottom-0 right-0  flex items-center w-full  transition-all duration-900 delay-500 transition-transform duration-5 ease-out ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          } hover:-translate-y-[2px]  hover:bg-[#176b3a]`}
        >
     <a
  href="/contact"
  className="group inline-flex items-center justify-center gap-2 w-full border border-black px-12 py-6 text-[14px] tracking-wide hover:bg-[#223614] hover:text-white transition-colors duration-700"
>
  <span className="title text-[#223614] text-[14px] group-hover:text-white leading-none">GET IN TOUCH</span>

  <span className="flex items-center">
    {/* line */}
    <span className="w-4 h-[0.5px] bg-black transition-colors duration-700 group-hover:bg-white" />
    
    {/* arrow head */}
    <span className="w-2 h-2 border-t-1 border-r-1 border-black rotate-45 -ml-[8px] transition-colors duration-700 group-hover:border-white" />
  </span>
</a>

        </div>
      </div>
       
      {/* Image */}
      <div
        className={`order-1 md:order-2 w-[100vw] max-w-2xl h-[50vh] lg:h-[100vh] max-h-md overflow-hidden transition-all duration-900 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <img
          src="/img/second_image.webp" // apni image path yaha dalna
          alt="life"
          className="w-full h-full object-cover"
        />
      </div>

    </section>
  );
}
