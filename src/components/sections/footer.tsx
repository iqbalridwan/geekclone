import React from 'react';
import Image from 'next/image';
import { Linkedin, Instagram, Youtube, Music2 } from 'lucide-react';

/**
 * Footer component for GeekGarden website.
 * Follows the high-level design system and replicates the layout from the provided screenshots and HTML structure.
 */
const Footer = () => {
  return (
    <footer className="w-full bg-[#E1F3FF] pt-[60px] pb-[20px] font-sans">
      <div className="container mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Left Section: Logo, Address, and Contact */}
          <div className="flex flex-col space-y-6">
            <div className="flex flex-col items-start">
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/0917f6-e1750400805392-1.png"
                alt="GeekGarden Logo"
                width={200}
                height={52}
                className="h-auto w-auto max-w-[200px]"
              />
            </div>

            <div className="flex flex-col space-y-4">
              <div>
                <h4 className="text-[#0D3268] font-bold text-[18px] mb-2 font-display">Office</h4>
                <p className="text-[#4A4A4A] text-[14px] leading-[1.6] max-w-[450px] m-0">
                  Kopen Utama no. 57, Jalan Kaliurang KM 7.5, Banteng, Sinduharjo, Ngaglik, Sleman Regency,<br />
                  Special Region of Yogyakarta, Indonesia 55581
                </p>
              </div>

              <div>
                <h4 className="text-[#0D3268] font-bold text-[18px] mb-2 font-display">Contact</h4>
                <p className="text-[#4A4A4A] text-[14px] m-0">
                  Business: <a href="mailto:info@geekgarden.id" className="hover:text-[#4480FF] transition-colors">info@geekgarden.id</a><br />
                  Career: <a href="mailto:hrd@geekgarden.id" className="hover:text-[#4480FF] transition-colors">hrd@geekgarden.id</a>
                </p>
              </div>
            </div>

            {/* Social Media and Privacy */}
            <div className="flex flex-col space-y-4 pt-2">
              <div className="flex items-center space-x-3">
                <a href="https://www.tiktok.com/@geekgarden.id" className="w-[32px] h-[32px] bg-[#4480FF] rounded-full flex items-center justify-center text-white hover:bg-[#0D3268] transition-colors" aria-label="Tiktok">
                  <Music2 size={16} />
                </a>
                <a href="https://www.instagram.com/geekgarden.id" className="w-[32px] h-[32px] bg-[#4480FF] rounded-full flex items-center justify-center text-white hover:bg-[#0D3268] transition-colors" aria-label="Instagram">
                  <Instagram size={16} />
                </a>
                <a href="https://www.youtube.com/@geekgardendotid" className="w-[32px] h-[32px] bg-[#4480FF] rounded-full flex items-center justify-center text-white hover:bg-[#0D3268] transition-colors" aria-label="Youtube">
                  <Youtube size={16} />
                </a>
                <a href="https://www.linkedin.com/company/geekgarden/" className="w-[32px] h-[32px] bg-[#4480FF] rounded-full flex items-center justify-center text-white hover:bg-[#0D3268] transition-colors" aria-label="LinkedIn">
                  <Linkedin size={16} />
                </a>
              </div>
              <a href="#" className="text-[#4480FF] text-[14px] font-semibold hover:underline decoration-2 transition-all">
                Privacy Policy
              </a>
            </div>
          </div>

          {/* Right Section: Certification Badges */}
          <div className="flex flex-col items-center md:items-end justify-center md:justify-end">
            <div className="flex flex-wrap justify-center md:justify-end items-center gap-4 md:gap-6">
              <div className="relative w-[100px] h-auto flex items-center justify-center">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-DUNS-Registered-3.webp"
                  alt="DUNS Registered"
                  width={90}
                  height={90}
                  className="object-contain"
                />
              </div>
              <div className="relative h-auto flex items-center justify-center">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-PSE-4.webp"
                  alt="PSE Kominfo"
                  width={80}
                  height={80}
                  className="object-contain"
                />
              </div>
              <div className="relative w-[100px] h-auto flex items-center justify-center">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-ISO-QMS-5.webp"
                  alt="ISO 9001"
                  width={90}
                  height={90}
                  className="object-contain"
                />
              </div>
              <div className="relative w-[100px] h-auto flex items-center justify-center">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-ISO-2700-6.webp"
                  alt="ISO 27001"
                  width={90}
                  height={90}
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* DMCA & Copyright Footer */}
        <div className="mt-16 pt-8 border-t border-[#D1E9FF] flex flex-col items-center space-y-4">
          <div className="inline-block bg-[#4d4d4d] rounded overflow-hidden">
            <div className="flex items-center text-[10px] font-bold uppercase tracking-tight">
              <span className="bg-[#4196c8] text-white px-1.5 py-0.5">DMCA</span>
              <span className="bg-[#333333] text-white px-1.5 py-0.5 flex items-center">
                <span className="mr-0.5">🔒</span> PROTECTED
              </span>
            </div>
          </div>
          <p className="text-[#4A4A4A] text-[12px] m-0 text-center">
            Copyright © 2025 PT Komuri Indonesia. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;