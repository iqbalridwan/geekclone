import React from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const TrustedBy = () => {
  const logos = [
    {
      name: 'ASYX',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Asyx-rhl3qwn8v41el4vzuh4gwsedw00qiai900ngoz9n28-11.webp',
      width: 120,
      height: 48,
    },
    {
      name: 'Indeso',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Indeso-rhl3r2aa0494isnsxjk8bqz5gb8xsh4n0skdkn1a0w-12.webp',
      width: 120,
      height: 48,
    },
    {
      name: 'Fingular',
      src: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Fingular-rhl3r1cfta7u76p6315lr97ouxdkks0wonww3d2o7-13.webp',
      width: 120,
      height: 48,
    },
  ];

  return (
    <section className="bg-white py-[80px] md:py-[100px] overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-12 max-w-[800px] mx-auto">
          <h2 className="text-[36px] font-bold text-[#0D3268] mb-6 font-display">
            Trusted by
          </h2>
          <p className="text-[16px] text-[#4A4A4A] leading-[1.6] font-sans">
            We have been trusted by business partners from various industry sectors and helped them build innovative and digitalized businesses.
          </p>
        </div>

        {/* Carousel / Logo Grid Area */}
        <div className="relative group max-w-[1000px] mx-auto">
          {/* Navigation Arrows */}
          <button 
            className="absolute left-[-20px] md:left-[-50px] top-1/2 -translate-y-1/2 z-10 p-2 text-[#0D3268] hover:text-[#4480FF] transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button 
            className="absolute right-[-20px] md:right-[-50px] top-1/2 -translate-y-1/2 z-10 p-2 text-[#0D3268] hover:text-[#4480FF] transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>

          {/* Logos Flex Container */}
          <div className="flex items-center justify-center gap-12 md:gap-24 flex-wrap px-4">
            {logos.map((logo, index) => (
              <div 
                key={index}
                className="flex items-center justify-center transition-opacity duration-300 hover:opacity-80 grayscale hover:grayscale-0"
              >
                <div className="relative h-[60px] w-auto min-w-[120px] flex items-center justify-center">
                  <Image
                    src={logo.src}
                    alt={`${logo.name} logo`}
                    width={logo.width}
                    height={logo.height}
                    className="object-contain max-h-full"
                    priority={index === 0}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Visual background element from the screenshot hints at a subtle divide */}
      <div className="mt-16 border-b border-[#D1E9FF] opacity-30 w-full" />
    </section>
  );
};

export default TrustedBy;