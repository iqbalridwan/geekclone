"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  MapPin, 
  Mail, 
  Phone, 
  Linkedin, 
  Instagram, 
  Youtube, 
  ChevronDown,
  Menu,
  X,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

/**
 * Navigation items configuration
 */
  const navItems = [
    {
      name: "Company",
      dropdown: [
        { name: "About Us", href: "/company/about-us" },
        { name: "Our Team", href: "/company/our-team" },
        { name: "Careers", href: "/company/careers" },
        { name: "Certifications", href: "/company/certifications" },
      ]
    },
    {
      name: "Services",
      dropdown: [
        { name: "Custom Software", href: "/services/custom-software" },
        { name: "IT Manpower", href: "/services/it-manpower" },
        { name: "Web Development", href: "/services/web-development" },
        { name: "Mobile Development", href: "/services/mobile-development" },
        { name: "UI/UX Design", href: "/services/ui-ux-design" },
        { name: "System Testing", href: "/services/system-testing" },
      ]
    },
    {
      name: "Product",
      dropdown: [
        { name: "SaaS Solutions", href: "/product/saas-solutions" },
        { name: "Enterprise ERP", href: "/product/enterprise-erp" },
        { name: "HRIS System", href: "/product/hris-system" },
      ]
    },
    {
      name: "Portfolio",
      dropdown: [
        { name: "Web Projects", href: "/portfolio/web-projects" },
        { name: "Mobile Projects", href: "/portfolio/mobile-projects" },
        { name: "UI/UX Case Studies", href: "/portfolio/ui-ux-case-studies" },
      ]
    },
    {
      name: "Insight",
      dropdown: [
        { name: "Blog", href: "/insight/blog" },
        { name: "Events", href: "/insight/events" },
        { name: "FAQ", href: "/insight/faq" },
      ]
    }
  ];

/**
 * Header component for GeekGarden
 * Includes a top information bar and a sticky main navigation menu.
 */
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="w-full relative z-[100]">
      {/* Top Bar - Contact and Socials */}
      <div className="bg-[#0d3268] text-white py-[10px] hidden lg:block border-b border-white/10">
        <div className="container mx-auto max-w-[1240px] flex justify-between items-center px-4">
          {/* Contact Info */}
          <div className="flex items-center gap-6">
            <a 
              href="https://g.co/kgs/74HeDdk" 
              className="flex items-center gap-1.5 text-[13px] hover:text-[#4480ff] transition-colors font-medium"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#4480ff]" />
              <span>Yogyakarta, Indonesia</span>
            </a>
            <a 
              href="mailto:info@geekgarden.id" 
              className="flex items-center gap-1.5 text-[13px] hover:text-[#4480ff] transition-colors font-medium"
            >
              <Mail className="w-3.5 h-3.5 text-[#4480ff]" />
              <span>info@geekgarden.id</span>
            </a>
            <a 
              href="tel:+628112633681" 
              className="flex items-center gap-1.5 text-[13px] hover:text-[#4480ff] transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#4480ff]" />
              <span>+628112633681</span>
            </a>
          </div>

          {/* Social Media Icons */}
          <div className="flex items-center gap-3">
            {[
              { icon: <Linkedin className="w-3.5 h-3.5" />, href: "https://www.linkedin.com/company/geekgarden/", label: "Linkedin" },
              { icon: <Instagram className="w-3.5 h-3.5" />, href: "https://www.instagram.com/geekgarden.id", label: "Instagram" },
              { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.47V14.5c0 1.52-.39 3.12-1.37 4.21-.98 1.1-2.4 1.75-3.9 1.83-1.52.08-3.12-.46-4.17-1.42-1.05-.96-1.63-2.32-1.69-3.75-.06-1.52.47-3.13 1.43-4.19.96-1.06 2.37-1.69 3.8-1.74 0 1.34-.01 2.67-.01 4.01-.76.02-1.53.33-2.04.88-.51.55-.78 1.33-.74 2.11.04.78.43 1.52 1.05 1.95.62.43 1.44.57 2.19.4 1.5-.33 2.59-1.87 2.51-3.41V.02z"/></svg>, href: "https://www.tiktok.com/@geekgarden.id", label: "Tiktok" },
              { icon: <Youtube className="w-3.5 h-3.5" />, href: "https://www.youtube.com/@geekgardendotid", label: "Youtube" },
              { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42zm3.04 0c0 3.22-.43 5.84-.97 5.84-.54 0-.97-2.62-.97-5.84s.43-5.84.97-5.84c.54 0 .97 2.62.97 5.84z"/></svg>, href: "https://medium.com/@geekgardenid", label: "Medium" },
            ].map((social, idx) => (
              <a 
                key={idx}
                href={social.href}
                className="w-7 h-7 flex items-center justify-center rounded-full bg-white/5 hover:bg-[#4480ff] transition-all duration-300 transform hover:scale-110"
                aria-label={social.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={cn(
        "bg-white w-full z-[99] border-b border-[#d1e9ff]/30 shadow-sm transition-all duration-300",
        isScrolled ? "sticky top-0 shadow-md h-[75px]" : "h-[90px]"
      )}>
        <div className="container mx-auto max-w-[1240px] h-full px-4 flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="block">
              <img 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/0917f6-e1750400805392-1.png"
                alt="GeekGarden"
                className={cn(
                  "transition-all duration-300 w-auto object-contain",
                  isScrolled ? "h-[40px]" : "h-[45px] lg:h-[55px]"
                )}
              />
            </a>
          </div>

          {/* Menu Items (Desktop) */}
          <div className="hidden lg:flex items-center gap-[1.8rem] flex-grow justify-center h-full">
            {navItems.map((item) => (
              <div 
                key={item.name} 
                className="relative h-full flex items-center"
                onMouseEnter={() => setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button className={cn(
                  "flex items-center gap-1.5 text-[15px] font-semibold text-[#0d3268] hover:text-[#4480ff] transition-colors py-4 h-full",
                  activeDropdown === item.name && "text-[#4480ff]"
                )}>
                  {item.name}
                  <ChevronDown className={cn(
                    "w-3.5 h-3.5 transition-transform duration-300",
                    activeDropdown === item.name && "rotate-180"
                  )} />
                </button>
                
                {/* Dropdown Indicator Line */}
                <motion.div 
                  initial={false}
                  animate={{ 
                    width: activeDropdown === item.name ? '100%' : '0%',
                    opacity: activeDropdown === item.name ? 1 : 0 
                  }}
                  className="absolute bottom-0 left-0 h-[2px] bg-[#4480ff]" 
                />

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {activeDropdown === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 w-[220px] bg-white border border-gray-100 shadow-xl rounded-b-xl py-3 z-[101]"
                    >
                      {item.dropdown.map((subItem) => (
                        <a
                          key={subItem.name}
                          href={subItem.href}
                          className="flex items-center justify-between px-5 py-2.5 text-[14px] font-medium text-gray-700 hover:text-[#4480ff] hover:bg-[#f5f9ff] transition-all"
                        >
                          {subItem.name}
                          <ChevronRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right Section: Language Swapper & CTA & Mobile Toggle */}
          <div className="flex items-center gap-[1rem] lg:gap-[1.5rem]">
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
              
              <div className="absolute top-full right-0 mt-2 w-[150px] bg-white shadow-xl rounded-lg py-2 border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <button className="flex items-center gap-3 w-full px-4 py-2 hover:bg-gray-50 text-[14px] font-medium text-gray-700">
                  <img src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Flag_of_Indonesia-scaled-2.webp" className="w-5 h-3.5" alt="ID" />
                  Indonesia
                </button>
                <button className="flex items-center gap-3 w-full px-4 py-2 hover:bg-gray-50 text-[14px] font-medium text-gray-700">
                  <img src="https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg" className="w-5 h-3.5" alt="EN" />
                  English
                </button>
              </div>
            </div>

            {/* CTA Button */}
            <a 
              href="/#contact" 
              className="bg-[#4480ff] hover:bg-[#3366cc] text-white px-[18px] lg:px-[25px] py-[10px] lg:py-[13px] rounded-[10px] text-[14px] lg:text-[15px] font-bold transition-all duration-300 shadow-[0_4px_12px_rgba(68,128,255,0.3)] hover:-translate-y-1 hidden sm:block"
            >
              Contact Us
            </a>

            {/* Mobile Menu Icon */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button className="lg:hidden p-2 text-[#0d3268] hover:bg-gray-100 rounded-lg transition-colors">
                  <Menu className="w-7 h-7" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:max-w-[350px] p-0 border-none">
                <SheetHeader className="p-6 border-b border-gray-100">
                  <div className="flex justify-between items-center">
                    <SheetTitle>
                      <img 
                        src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/0917f6-e1750400805392-1.png"
                        alt="GeekGarden"
                        className="h-[40px] w-auto"
                      />
                    </SheetTitle>
                  </div>
                </SheetHeader>
                
                <div className="flex flex-col h-full overflow-y-auto pb-20">
                  <div className="flex flex-col py-4">
                    {navItems.map((item) => (
                      <div key={item.name} className="flex flex-col border-b border-gray-50 last:border-none">
                        <button 
                          onClick={() => setExpandedMobile(expandedMobile === item.name ? null : item.name)}
                          className="flex items-center justify-between px-6 py-4 text-[16px] font-semibold text-[#0d3268] hover:bg-gray-50 transition-colors"
                        >
                          {item.name}
                          <ChevronDown className={cn(
                            "w-4 h-4 transition-transform duration-300",
                            expandedMobile === item.name && "rotate-180"
                          )} />
                        </button>
                        
                        <AnimatePresence>
                          {expandedMobile === item.name && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden bg-[#f9fbff]"
                            >
                              {item.dropdown.map((subItem) => (
                                <a
                                  key={subItem.name}
                                  href={subItem.href}
                                  className="block px-10 py-3 text-[15px] text-gray-600 hover:text-[#4480ff] transition-colors"
                                  onClick={() => setMobileOpen(false)}
                                >
                                  {subItem.name}
                                </a>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>

                  {/* Mobile Bottom Section */}
                  <div className="mt-auto p-6 space-y-6">
                    <div className="flex flex-col gap-4">
                      <a href="tel:+628112633681" className="flex items-center gap-3 text-gray-600 font-medium">
                        <div className="w-10 h-10 rounded-full bg-[#f0f7ff] flex items-center justify-center text-[#4480ff]">
                          <Phone className="w-5 h-5" />
                        </div>
                        +62 811 2633 681
                      </a>
                      <a href="mailto:info@geekgarden.id" className="flex items-center gap-3 text-gray-600 font-medium">
                        <div className="w-10 h-10 rounded-full bg-[#f0f7ff] flex items-center justify-center text-[#4480ff]">
                          <Mail className="w-5 h-5" />
                        </div>
                        info@geekgarden.id
                      </a>
                    </div>

                      <a 
                        href="/#contact" 
                        onClick={() => setMobileOpen(false)}
                        className="block w-full bg-[#4480ff] text-white text-center py-4 rounded-xl font-bold text-[16px] shadow-lg shadow-blue-200"
                      >
                        Contact Us
                      </a>

                    <div className="flex items-center justify-center gap-4 pt-2">
                      {[
                        { icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/company/geekgarden/" },
                        { icon: <Instagram className="w-5 h-5" />, href: "https://www.instagram.com/geekgarden.id" },
                        { icon: <Youtube className="w-5 h-5" />, href: "https://www.youtube.com/@geekgardendotid" },
                      ].map((social, idx) => (
                        <a 
                          key={idx}
                          href={social.href}
                          className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-[#0d3268] hover:bg-[#4480ff] hover:text-white transition-all"
                        >
                          {social.icon}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;