"use client";

export default function LilacHero() {
  return (
    <section className="relative py-20 md:py-32 w-full lg:px-0 overflow-hidden bg-[#e6e0da]" >
      <div className="lg:max-w-6xl w-100 lg:mx-9 grid md:grid-cols-2 gap-2 items-center relative">

        {/* LEFT CONTENT */}
        <div className="order-2 md:order-1 title space-y-6 z-10 px-12 lg:px-0 ">
          <h2 className="title text-3xl md:text-[49px] w-[100vw]">
            Hi, I’m Lilac.
          </h2>

          <p className="text-black text-[14px] lg:text-[19px]  px-0 leading-relaxed w-[80vw] lg:max-w-lg">

            I'm committed to providing a safe and supportive environment where
            we can explore your thoughts, feelings, and behaviors. With empathy
            and guidance, we'll work together to navigate the challenges life
            throws your way.
          </p>

          <a
            href="/contact"
            className="inline-flex lg:w-full lg:ml-19 lg:mt-20 ml-10 mt-20   items-center gap-3 border border-black px-6 py-3 lg:px-5 lg:py-2 text-sm tracking-wide hover:bg-[#223614] hover:text-white transition-all duration-500 group"
          >
            WORK WITH ME

            <span className="flex items-center">
              <span className="w-4 h-[1px] bg-black group-hover:bg-white transition" />
              <span className="w-2 h-2 border-t border-r border-black rotate-45 -ml-[6px] group-hover:border-white transition" />
            </span>
          </a>
        </div>

        {/* RIGHT IMAGES */}
        <div className="order-1 md:order-2 relative flex w-[100vw]  lg:px-0 sm:justify-center">

          {/* ARCH IMAGE */}
          <div className="w-[50vw] md:w-[32vw] h-[50vh] md:h-[100vh] mx-auto lg:px-0 overflow-hidden rounded-[200px_200px_0_0]">
            <img
              src="/img/fourth_image.webp"
              alt="hero"
              className="w-full h-full object-cover"
            />
          </div>

          {/* FLOATING CIRCLE IMAGE */}
          <div className="absolute lg:-bottom-6 bottom-0 lg:right-80 right-20 w-24 md:w-70 h-24 md:h-70 rounded-full overflow-hidden ">
            <img
              src="/img/fourth_circle_img.webp"
              alt="circle"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
