"use client";
import { useState, useEffect } from "react";

import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
   const [isTop, setIsTop] = useState(true);
const [showMenu, setShowMenu] = useState(false);

useEffect(() => {
  if (open) setShowMenu(true);
  else setTimeout(() => setShowMenu(false), 500); // animation duration
   if (open) {
    document.body.style.overflow = "hidden";
  } else {
    // Wait for animation to finish
    setTimeout(() => {
      document.body.style.overflow = "auto";
    }, 500); // ye same duration jo tumhare menu animation ka hai
  }

  // Cleanup on unmount
  return () => {
    document.body.style.overflow = "auto";
  };
}, [open]);
   useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      // navbar hide/show
      if (Math.abs(currentScroll - lastScrollY) > 10) {
        if (currentScroll > lastScrollY) {
          setShowNavbar(false);
        } else {
          setShowNavbar(true);
        }
      }

      // top detect
      setIsTop(currentScroll < 150);

      setLastScrollY(currentScroll);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed animate-header top-0 w-full z-50 transition-transform duration-500 ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      }  ${
        isTop
          ? "bg-transparent"
          : "bg-[#faf5f0] "
      }`} 
    >
      <div className="container mx-auto flex items-center justify-between py-14 px-8 lg:px-2 lg:py-4">
        {/* Logo */}
       <div className="order-2 lg:order-1 title text-[18px] leading-[21px] text-[#334525] md:text-[32px] md:leading-[39px] z-[60] antialiased">
  <Link href="/">Lilac Template</Link>
</div>

        {/* Desktop Navigation */}
        <nav className="hidden  lg:flex  lg:order-2 md:order-1   gap-12 font-Goph">
        <Link
  href="/blog"
  className="Nav_link font-thin font weight-100 text-[19px] leading-[31px] text-[#334525] hover:text-gray-200 transition-colors duration-300 antialiased"
>
  Blog
</Link>

<Link
  href="/contact"
  className="Nav_link font-thin text-[19px] leading-[31px] text-[#223616] hover:text-gray-200 transition-colors duration-300 antialiased"
>
  Contact
</Link>

        </nav>

        {/* Mobile Burger */}
        <button
  className="flex order-1   lg:hidden  relative w-6 h-6 z-[60]"
  onClick={() => setOpen(!open)}
>
  {/* Line 1 */}
  <span
    className={`absolute left-0 w-full h-[2px] bg-[#334525] transition-all duration-300 
    ${open ? "rotate-45 top-1/2" : "top-1"}`}
  ></span>

  {/* Line 2 */}
  <span
    className={`absolute left-0 w-full h-[2px] bg-[#334525] transition-all duration-300 
    ${open ? "-rotate-45 top-1/2" : "bottom-1"}`}
  ></span>
</button>

      </div>

      {/* Fullscreen Mobile Menu */}
    {showMenu && (
 <div
  className={`fixed top-0 h-[100vh] w-full bg-[#faf5f0] flex flex-col items-center justify-center gap-8 text-2xl
  transition-all duration-500
${open ? "animate-slideUp" : "animate-out"} `} 
>
<Link
  href="/blog"
  onClick={() => setOpen(false)}
  className={`Nav_link ${open ? "animate-slideUp" : "animate-out"} text-[42px] text-[#223614] leading-[42px]`}
>
  Blog
</Link>

<Link
  href="/contact"
  onClick={() => setOpen(false)}
  className={`Nav_link ${open ? "animate-slideUp" : "animate-out"} [animation-delay:0.15s] text-[42px] text-[#223614] leading-[42px]`}
>
  Contact
</Link>





          {/* Close button */}
        

        </div>
  )}
   
    </header>
  );
}
