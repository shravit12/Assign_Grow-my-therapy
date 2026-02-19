"use client";

export default function Bot_section() {
  return (
    <section className="relative h-[75vh] py-20 md:py-10 w-full lg:px-4 overflow-hidden bg-[#7d7a46]" >
      <div className="lg:max-w-6xl w-100vw lg:mx-9 grid  gap-2 items-center relative">

        {/* LEFT CONTENT */}
       <div className="title space-y-12 z-10 px-6 lg:px-0 text-center max-w-2xl mx-auto">

  <h2 className="text-3xl text-white  md:text-[49px] w-full ">
    Hi, I’m Lilac.
  </h2>

  <p className="text-white  text-[14px] lg:text-[19px] leading-relaxed">
    I'm committed to providing a safe and supportive environment where
    we can explore your thoughts, feelings, and behaviors. With empathy
    and guidance, we'll work together to navigate the challenges life
    throws your way.
  </p>

  <a
    href="/contact"
    className="inline-flex items-center gap-3 border border-white px-6 py-3 text-sm tracking-wide text-white hover:bg-[#223614] hover:text-white transition-all duration-500 group mx-auto"
  >
    WORK WITH ME

    <span className="flex items-center">
      <span className="w-4 h-[1px] bg-white group-hover:bg-white transition" />
      <span className="w-2 h-2 border-t border-r border-white rotate-45 -ml-[6px] group-hover:border-white transition" />
    </span>
  </a>

</div>

      </div>  
        
      
    </section>
  );
}
