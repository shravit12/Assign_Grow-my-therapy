"use client";

import { useEffect, useRef, useState } from "react";
const specialties = [
  {
    title: "Self-Esteem",
    desc: "Building a strong sense of self-worth is key to living a fulfilled life. Let's work together to bolster your self-esteem.",
    img: "/img/special_list_1.webp",
  },
  {
    title: "Relationships",
    desc: "Navigating relationships can be complex. I'm here to guide through these complexity to help you form  connections.",
    img: "/img/special_list_2.webp",
  },
  {
    title: "Burnout",
    desc: "Feeling overwhelmed by your career is more common than think. we'll identify strategies to manage and  burnout.",
    img: "/img/special_list_3.webp",
  },
];

export default function Specialties() {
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
    <section ref={ref}  className={`py-10 px-8 lg:px-14 w-[100%]  `}>
      <h2 className={`title text-center text-[#223614] text-3xl md:text-[49px] md:leading-[78px] font-semibold mb-16 transition-all duration-900 delay-300  ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}>
        My Specialties
      </h2>

      <div className="grid  md:grid-cols-3 gap-5">
        {specialties.map((item, i) => (
          <div key={i} className={`text-left bg-[#e6e0da] lg:h-[74vh] border-black border-1 space-y-9 transition-all duration-900 delay-600  ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}>
            <h3 className="title px-4 pt-4 text-xl lg:text-[19px] md:leading-[21px] font-semibold">{item.title}</h3>

            <p className="title text-[#473533] text-[10px] lg:text-[14px] lg:leading-[23px] px-4 ">
              {item.desc}
            </p>

            <div className="flex justify-center py-6">
              <img
                src={item.img}
                className="lg:w-60 w-30 lg:h-60 h-30 object-cover rounded-full"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
