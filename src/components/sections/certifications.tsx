import React from 'react';
import Image from 'next/image';

const certifications = [
  {
    logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-DUNS-Registered-3.webp",
    title: "Global Trust and Credibility",
    description: "Our D-U-N-S® registration establishes global trust, showcasing our proven reliability and excellence in managing IT projects of all sizes.",
    alt: "DUNS Registered Logo"
  },
  {
    logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-PSE-4.webp",
    title: "Local Compliance",
    description: "Registered with Indonesia's PSE Kominfo, we ensure secure and compliant operations by adhering to local regulations.",
    alt: "PSE Kominfo Logo"
  },
  {
    logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-ISO-QMS-5.webp",
    title: "Commitment to Quality",
    description: "Our ISO 9001:2015 certification highlights our commitment to delivering high-quality and consistent services.",
    alt: "ISO 9001:2015 Logo"
  },
  {
    logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-ISO-2700-6.webp",
    title: "Data Security Excellence",
    description: "ISO/IEC 27001:2022 certification underscores our commitment to safeguarding sensitive data and maintaining robust security.",
    alt: "ISO/IEC 27001:2022 Logo"
  }
];

export default function Certifications() {
  return (
    <section className="bg-[#E1F3FF] py-20 px-4 md:px-0">
      <div className="container mx-auto max-w-[1240px]">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-[32px] md:text-[36px] font-bold text-[#0D3268] mb-6 font-display">
            Authorization & Certification
          </h2>
          <p className="text-[16px] md:text-[18px] text-[#4A4A4A] max-w-[800px] mx-auto leading-relaxed">
            Your trust is our priority. We have official certifications that guarantee the quality and safety of our services for you.
          </p>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((item, index) => (
            <div 
              key={index} 
              className="bg-white rounded-[15px] p-8 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-[0px_10px_30px_rgba(13,50,104,0.08)] border border-[#D1E9FF]/40"
            >
              {/* Logo Container */}
              <div className="relative h-[90px] w-full flex items-center justify-center mb-8">
                <Image
                  src={item.logo}
                  alt={item.alt}
                  width={index === 0 ? 120 : index === 1 ? 130 : 100}
                  height={90}
                  className="object-contain"
                  style={{ maxHeight: '90px' }}
                />
              </div>

              {/* Text Content */}
              <h3 className="text-[20px] font-bold text-[#0D3268] mb-4 leading-tight font-display">
                {item.title}
              </h3>
              <p className="text-[14px] leading-[1.6] text-[#4A4A4A]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}