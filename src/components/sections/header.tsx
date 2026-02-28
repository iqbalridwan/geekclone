import React from 'react';
import Image from 'next/image';
import { 
  MapPin, 
  Mail, 
  Phone, 
  Linkedin, 
  Instagram, 
  Youtube, 
  ChevronDown 
} from 'lucide-react';

/**
 * Header component for GeekGarden
 * Includes a top information bar and a sticky main navigation menu.
 */
const Header = () => {
  return (
    <header className="w-full relative z-[100]">
      {/* Top Bar - Contact and Socials */}
      <div className="bg-[#0d3268] text-white py-[10px] hidden lg:block">
        <div className="container mx-auto max-w-[1240px] flex justify-between items-center px-4">
          {/* Contact Info */}
          <div className="flex items-center gap-6">
            <a 
              href="https://g.co/kgs/74HeDdk" 
              className="flex items-center gap-1.5 text-[14px] hover:text-[#4480ff] transition-colors font-medium"
            >
              <MapPin className="w-4 h-4 text-[#4480ff]" />
              <span>Yogyakarta, Indonesia</span>
            </a>
            <a 
              href="mailto:info@geekgarden.id" 
              className="flex items-center gap-1.5 text-[14px] hover:text-[#4480ff] transition-colors font-medium"
            >
              <Mail className="w-4 h-4 text-[#4480ff]" />
              <span>info@geekgarden.id</span>
            </a>
            <a 
              href="tel:+628112633681" 
              className="flex items-center gap-1.5 text-[14px] hover:text-[#4480ff] transition-colors font-medium"
            >
              <Phone className="w-4 h-4 text-[#4480ff]" />
              <span>+628112633681</span>
            </a>
          </div>

          {/* Social Media Icons */}
          <div className="flex items-center gap-3">
            {[
              { icon: <Linkedin className="w-4 h-4" />, href: "https://www.linkedin.com/company/geekgarden/", label: "Linkedin" },
              { icon: <Instagram className="w-4 h-4" />, href: "https://www.instagram.com/geekgarden.id", label: "Instagram" },
              { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.47V14.5c0 1.52-.39 3.12-1.37 4.21-.98 1.1-2.4 1.75-3.9 1.83-1.52.08-3.12-.46-4.17-1.42-1.05-.96-1.63-2.32-1.69-3.75-.06-1.52.47-3.13 1.43-4.19.96-1.06 2.37-1.69 3.8-1.74 0 1.34-.01 2.67-.01 4.01-.76.02-1.53.33-2.04.88-.51.55-.78 1.33-.74 2.11.04.78.43 1.52 1.05 1.95.62.43 1.44.57 2.19.4 1.5-.33 2.59-1.87 2.51-3.41V.02z"/></svg>, href: "https://www.tiktok.com/@geekgarden.id", label: "Tiktok" },
              { icon: <Youtube className="w-4 h-4" />, href: "https://www.youtube.com/@geekgardendotid", label: "Youtube" },
              { icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42zm3.04 0c0 3.22-.43 5.84-.97 5.84-.54 0-.97-2.62-.97-5.84s.43-5.84.97-5.84c.54 0 .97 2.62.97 5.84z"/></svg>, href: "https://medium.com/@geekgardenid", label: "Medium" },
            ].map((social, idx) => (
              <a 
                key={idx}
                href={social.href}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-[#4480ff] transition-all duration-300 transform hover:scale-110"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-white sticky top-0 w-full z-[99] border-b border-[#d1e9ff]/30 shadow-sm">
        <div className="container mx-auto max-w-[1240px] h-[90px] px-4 flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="block">
              <img 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/0917f6-e1750400805392-1.png"
                alt="GeekGarden"
                className="h-[45px] lg:h-[55px] w-auto object-contain"
              />
            </a>
          </div>

          {/* Menu Items */}
          <div className="hidden lg:flex items-center gap-[1.5rem] flex-grow justify-center">
            {[
              { name: "Company", hasDropdown: true },
              { name: "Services", hasDropdown: true },
              { name: "Product", hasDropdown: true },
              { name: "Portfolio", hasDropdown: true },
              { name: "Insight", hasDropdown: true }
            ].map((item) => (
              <div key={item.name} className="group relative">
                <button className="flex items-center gap-1.5 text-[15px] font-semibold text-[#0d3268] hover:text-[#4480ff] transition-colors py-4">
                  {item.name}
                  <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-300" />
                </button>
                {/* Dropdown Indicator Line */}
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#4480ff] transition-all duration-300 group-hover:w-full opacity-0 group-hover:opacity-100" />
              </div>
            ))}
          </div>

          {/* Right Section: Language Swapper & CTA */}
          <div className="flex items-center gap-[1.5rem]">
            {/* Language Swapper */}
            <div className="relative group cursor-pointer lg:block hidden">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-100 hover:bg-gray-50 transition-colors">
                <img 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Flag_of_Indonesia-scaled-2.webp"
                  className="w-[20px] h-[14px] object-cover shadow-sm"
                  alt="Indonesian"
                />
                <ChevronDown className="w-3 h-3 text-[#0d3268]" />
              </div>
            </div>

            {/* CTA Button */}
            <a 
              href="#contact" 
              className="bg-[#4480ff] hover:bg-[#3366cc] text-white px-[25px] py-[13px] rounded-[10px] text-[15px] font-bold transition-all duration-300 shadow-[0_4px_12px_rgba(68,128,255,0.3)] hover:-translate-y-1 block"
            >
              Contact Us
            </a>

            {/* Mobile Menu Icon (SVG representation as requested) */}
            <button className="lg:hidden p-2 text-[#0d3268]">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;