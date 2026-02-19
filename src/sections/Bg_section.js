"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Education",
    a: "Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea.",
  },
  {
    q: "Licensure",
    a: "SEuphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea.",
  },
  {
    q: "Certification",
    a: "Euphorbia dianthus alchemilla muscari lavandula anthurium artemesia false artemesia moluccella gladiolus cirsium trollius anthurium prunus delphinium achillea..",
  },
];

export default function Bg_section() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="h-[55vh] py-1 md:py-1 mx-auto  w-full flex justify-center grid bg-[#e6e0da] overflow-hidden">
         
      <div className="max-w-3xl  mx-1  md:py-1">
       
        {/* Title */}
        <h2 className="text-3xl md:text-[41px] title mb-10 text-center">My Professional Background</h2>

        {/* Accordion */}
        <div className="divide-y border-t border-b">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;

            return (
              <div key={i}>
                {/* Question */}
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between py-1 text-left group"
                >
                  <span className="title text-lg  md:text-[24px]">
                    {item.q}
                  </span>

                  {/* Plus / Minus Icon */}
                  <span className="relative w-6 h-6 flex items-center justify-center">
                    <span
                      className={`absolute w-5 h-[1px] bg-black transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                    <span
                      className={`absolute h-5 w-[1px] bg-black transition-opacity duration-300 ${
                        isOpen ? "opacity-0" : "opacity-100"
                      }`}
                    />
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`grid transition-all duration-500 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100 pb-6"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-gray-600 leading-relaxed max-w-md">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
