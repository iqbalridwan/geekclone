import React from 'react';

/**
 * AboutStats component clones the "At GeekGarden, we’re more than just Software House" section.
 * It features a white card with rounded top corners, containing a text description on the left 
 * and a grid of performance stats on the right.
 */
const AboutStats: React.FC = () => {
    return (
      <section id="about" className="relative w-full bg-[#E1F3FF] -mt-10 lg:-mt-20">

      <div className="container mx-auto px-4 md:px-6">
        {/* Main Card Container */}
        <div className="bg-white rounded-t-[40px] md:rounded-t-[60px] p-8 md:p-12 lg:p-16 shadow-none flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
          
          {/* Left Column: Text Description */}
          <div className="w-full lg:w-3/5 space-y-6">
            <h2 className="text-[#0D3268] text-[28px] md:text-[36px] font-bold leading-[1.2] font-display">
              At GeekGarden, we’re more than just Software House.
            </h2>
            <div className="space-y-4 text-[#4A4A4A] text-base leading-relaxed font-sans">
              <p>
                For over a decade, our team in Indonesia has helped startups, SMEs, and enterprises grow with custom applications and scalable digital solutions. We work with clients worldwide, bridging ideas and execution through real-time collaboration, workshops, and full transparency.
              </p>
              <p>
                Whether you need to scale your team, streamline operations, or modernize your business, we offer IT Manpower Sharing or IT Outsourcing, Custom Software Development, and Digital Transformation Solutions to match your goals.
              </p>
              <p>
                Certified by DUNS, PSE Kominfo, ISO 9001, and ISO 27001, we deliver secure, high-quality results you can trust. From consultation to deployment, we keep you involved every step of the way.
              </p>
            </div>
          </div>

          {/* Right Column: Performance Stats Grid */}
          <div className="w-full lg:w-2/5 grid grid-cols-2 gap-x-8 gap-y-12">
            
            {/* Stat 1: 13+ Years */}
            <div className="flex border-l-[3px] border-[#4480FF] pl-5 py-1">
              <div className="flex flex-col">
                <span className="text-[#0D3268] text-[42px] leading-none font-bold font-display">13+</span>
                <span className="text-[#4A4A4A] text-[14px] mt-2 font-medium">Years</span>
              </div>
            </div>

            {/* Stat 2: 95% SLA Success Rate */}
            <div className="flex border-l-[3px] border-[#4480FF] pl-5 py-1">
              <div className="flex flex-col">
                <span className="text-[#0D3268] text-[42px] leading-none font-bold font-display">95%</span>
                <span className="text-[#4A4A4A] text-[14px] mt-2 font-medium">SLA Success Rate</span>
              </div>
            </div>

            {/* Stat 3: 55+ Areas of Expertise */}
            <div className="flex border-l-[3px] border-[#4480FF] pl-5 py-1">
              <div className="flex flex-col">
                <span className="text-[#0D3268] text-[42px] leading-none font-bold font-display">55+</span>
                <span className="text-[#4A4A4A] text-[14px] mt-2 font-medium">Areas of Expertise</span>
              </div>
            </div>

            {/* Stat 4: 125+ Clients Worldwide */}
            <div className="flex border-l-[3px] border-[#4480FF] pl-5 py-1">
              <div className="flex flex-col">
                <span className="text-[#0D3268] text-[42px] leading-none font-bold font-display">125+</span>
                <span className="text-[#4A4A4A] text-[14px] mt-2 font-medium">Clients Worldwide</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutStats;