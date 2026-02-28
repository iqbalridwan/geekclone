import React from 'react';
import Image from 'next/image';

const CoreServices = () => {
  const services = [
    {
      title: "Digital Transformation Solutions",
      description: "Transform your business with advanced technology to improve efficiency and competitiveness.",
      illustration: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Web-devices-pana-14.webp",
      link: "#",
      alt: "Digital Transformation Illustration"
    },
    {
      title: "Custom Software Development",
      description: "Applications and systems designed specifically for your business needs.",
      illustration: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Software-code-testing-pana-15.webp",
      link: "#",
      alt: "Custom Software Development Illustration"
    },
    {
      title: "IT Manpower Sharing Services",
      description: "Flexible and professional IT team for your IT project.",
      illustration: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Team-pana-16.webp",
      link: "#",
      alt: "IT Manpower Sharing Illustration"
    }
  ];

    return (
      <section id="services" className="py-20 bg-white">

      <div className="container mx-auto px-4 max-w-[1200px]">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-[36px] font-bold text-[#0d3268] mb-4 font-display">
            GeekGarden Core Services
          </h2>
          <p className="text-[16px] text-[#4a4a4a] max-w-2xl mx-auto font-sans">
            Discover our services provided just for you.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center group"
            >
              {/* Illustration Container */}
              <div className="relative w-full aspect-[4/3] mb-8 transition-transform duration-300 group-hover:-translate-y-2">
                <Image
                  src={service.illustration}
                  alt={service.alt}
                  fill
                  style={{ objectFit: 'contain' }}
                  className="px-4"
                />
              </div>

              {/* Text Content */}
              <h3 className="text-[20px] font-bold text-[#0d3268] mb-4 leading-tight min-h-[50px] flex items-center justify-center font-display">
                {service.title}
              </h3>
              <p className="text-[15px] text-[#4a4a4a] mb-8 leading-relaxed font-sans min-h-[60px]">
                {service.description}
              </p>

              {/* CTA Button */}
              <a
                href={service.link}
                className="inline-block px-8 py-3 bg-[#4480ff] text-white font-bold rounded-[8px] text-[14px] transition-all duration-300 hover:bg-[#3366cc] hover:shadow-[0_4px_12px_rgba(68,128,255,0.3)] hover:-translate-y-0.5"
              >
                Learn More
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreServices;