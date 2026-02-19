import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";
import Section_2 from "@/sections/Section_2"
import Specialties from "@/sections/Specialties"
import Third_sec from "@/sections/Third_sec"
import Lilac_page from "@/sections/Lilac_page"
import Faq_section from "@/sections/Faq_section"
import Bg_section from "@/sections/Bg_section"
import Bot_section from "@/sections/Bot_section"
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Section_2 />
      <Specialties />
      <Third_sec />
      <Lilac_page />
      <Faq_section />
      <Bg_section />
      <Bot_section />
    </>
  );
}
