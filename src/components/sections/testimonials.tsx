import React from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';

/**
 * Testimonials Component
 * 
 * A pixel-perfect clone of the Testimonials section.
 * Featuring a light aesthetic, Montserrat/Plus Jakarta Sans typography,
 * 5-star ratings, and specific company layouts for Petain and YADA.
 */

interface BrandTestimonial {
  logo: string;
  brandName: string;
  author: string;
  role: string;
  company: string;
  rating: number;
  content: string;
}

const testimonials: BrandTestimonial[] = [
  {
    logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Petain-1-qrkk3ztfps4q7ukw3cqg78kxindb8sux0v81ee5uk-20.png",
    brandName: "Petain",
    author: "Annisa Irma",
    role: "Head of Operation",
    company: "PT Petain Bumi Nusantara",
    rating: 5,
    content: "We are very pleased with our collaboration experience with the GeekGarden team. They are responsive and highly proactive in providing feedback related to technology and the technical aspects of project execution. Project updates are also provided in detail, allowing us to monitor the project's progress more easily."
  },
  {
    logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Yada-rhizl72i9uudzfdjictp1nechpk8p43u1t7hfkfg8w-9.png",
    brandName: "YADA",
    author: "Putu Romario",
    role: "Supervisor Operasional",
    company: "PT YADA Netstok Indonesia",
    rating: 5,
    content: "We are happy and satisfied with the performance and service provided by the GeekGarden team during the development of our application and website. Their quick responses and the solutions they offered have been extremely helpful in the development of our system."
  }
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-white overflow-hidden py-[80px] md:py-[100px]">
      <div className="container mx-auto px-4 max-w-[1200px]">
        {/* Section Header */}
        <div className="text-center mb-[60px]">
          <h2 className="text-[36px] font-[800] text-[#0d3268] font-display mb-4">
            Testimonials
          </h2>
          <p className="text-[16px] text-[#4a4a4a] font-sans">
            Let&apos;s hear what they say about us.
          </p>
        </div>

        {/* Testimonials Grid/Slider Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[60px] gap-y-[40px] relative">
          {testimonials.map((item, index) => (
            <div key={index} className="flex flex-col">
              {/* Reviewer Info Header */}
              <div className="flex items-start gap-4 mb-6 border-b border-[#D1E9FF] pb-6 min-h-[100px]">
                <div className="flex-shrink-0 w-[80px] h-[80px] relative flex items-center justify-center">
                  <Image 
                    src={item.logo} 
                    alt={item.brandName}
                    width={80}
                    height={80}
                    style={{ objectFit: 'contain' }}
                  />
                </div>
                
                <div className="flex flex-col pt-1">
                  <h3 className="text-[18px] font-[700] text-[#0d3268] font-display leading-tight mb-1">
                    {item.author}
                  </h3>
                  
                  {/* Rating Stars */}
                  <div className="flex mb-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={14} 
                        fill="#f7d12e" 
                        color="#f7d12e" 
                        className="mr-0.5"
                      />
                    ))}
                  </div>
                  
                  <p className="text-[13px] text-[#737373] font-sans leading-tight">
                    {item.role}, {item.company}
                  </p>
                </div>
              </div>

              {/* Review Content */}
              <div className="relative">
                <p className="text-[15px] leading-[1.65] text-[#4a4a4a] font-sans">
                  {item.content}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots (Static representative dots from screenshot) */}
        <div className="flex justify-center items-center gap-2 mt-[60px]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#4480ff]" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#d1e9ff]" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#d1e9ff]" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#d1e9ff]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}