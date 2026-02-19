"use client";

import { useEffect, useRef, useState } from "react";


export default function Third_sec() {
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
    <section  ref={ref} className="relative md:h-[80vh] lg:h-[115vh] flex flex-col bg-[#c3c0cc] md:flex-row justify-between   overflow-hidden">
     
      {/* Text */}
      <div className=" mt-12 lg:mt-8 order-1 max-w-2xl  md:h-[80vh] h-[100vh] lg:h-[109vh]  relative flex flex-col md:justify-center  items-left ">
        <h2
          className={`title  text-3xl lg:text-[49px] px-12 md:px-12 leading-[54px] py-2 lg:py-2 justify-center transition-all duration-900 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
         You don’t have to do this all alone.
        </h2>

        <p
          className={`title mt-1 lg:mt-1 text-black lg:text-[#223614] text-[19px] md:text-[19px] leading-[28px] md:leading-[31px] py-0 px-12 md:px-12  md:pt-10 transition-all duration-900 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
         If you are facing any of these, there’s hope:
        </p>
<ul className="title list-disc lg:pl-22 md:pl-12 pl-13 lg:pt-5 text-[19px] text-[#223614] space-y-3">
    <li>Persistent feelings of sadness or hopelessness</li>
    <li>Trouble focusing or making decisions</li>
    <li>Difficulty maintaining relationships</li>
    <li>Feeling constantly exhausted or unmotivated</li>
    <li>A pervasive sense of being overwhelmed</li>
  </ul>
        <p
          className={`title mt-2 text-black md:text-[#223614] text-[14px] md:text-[19px] leading-[28px] md:leading-[31px] px-12 md:px-12 transition-all duration-900 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
        



  <span className="title block mt-2">
    With empathy and guidance, we'll work together to navigate the challenges life throws your way.
  </span>

        </p>

        {/* Button */}
        <div
          className={`absolute md:bottom-8 bottom-0  lg:bottom-0 right-0  flex   w-full  transition-all duration-900 delay-500 transition-transform duration-5 ease-out ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          } hover:-translate-y-[2px]  hover:bg-[#176b3a]`}
        >
     <a
  href="/contact"
  className=" group inline-flex items-center justify-center gap-2 w-full border border-black px-12 py-6 text-[14px] tracking-wide hover:bg-[#223614] hover:text-white transition-colors duration-700"
>
  <span className="title text-[#223614] text-[14px] group-hover:text-white leading-none">WORK WITH ME</span>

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
        className={`  w-[100vw] max-w-2xl md:h-[80vh] lg:h-[140vh] max-h-md overflow-hidden transition-all duration-900 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <img
          src="/img/third_image.webp" // apni image path yaha dalna
          alt="life"
          className="w-full h-full object-cover"
        />
      </div>

    </section>
  );
}
