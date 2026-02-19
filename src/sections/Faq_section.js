"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Do you take insurance?",
    a: "I currently operate on a self-pay basis, but I can provide a superbill for out-of-network reimbursement.",
  },
  {
    q: "What are your rates?",
    a: "Sessions typically range between $120–$180 depending on duration and specialization.",
  },
  {
    q: "Do you have any openings?",
    a: "Availability changes weekly. Please reach out through the contact page to check current openings.",
  },
];

export default function Faq_section() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="py-20 md:py-28  grid md:grid-cols-2 ">
         <div className="w-[50vw] md:w-[32vw] h-[50vh] md:h-[100vh] mx-auto lg:px-0 overflow-hidden rounded-[200px_200px_0_0]">
            <img
              src="/img/fifth_image.webp"
              alt="hero"
              className="w-full h-full object-cover"
            />
          </div>
      <div className="max-w-3xl  mx-1 px-2 md:py-14">
       
        {/* Title */}
        <h2 className="text-3xl md:text-5xl title mb-10">FAQs</h2>

        {/* Accordion */}
        <div className="divide-y border-t border-b">
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;

            return (
              <div key={i}>
                {/* Question */}
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center justify-between py-5 text-left group"
                >
                  <span className="title text-lg  md:text-[41px]">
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
