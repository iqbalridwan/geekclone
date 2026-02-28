import React from 'react';
import Image from 'next/image';

const HeroSection = () => {
  return (
    <section 
      className="relative bg-[#E1F3FF] overflow-hidden"
      style={{
        paddingTop: '100px',
        paddingBottom: '80px',
      }}
    >
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Left Content Side */}
          <div className="flex-1 z-10">
            <h2 
              className="text-[#0D3268] font-display font-semibold text-[18px] lg:text-[20px] mb-4"
              style={{ lineHeight: '1.4' }}
            >
              We empower business with
            </h2>
            
            <h1 
              className="font-display font-extrabold text-[#0D3268] text-[32px] sm:text-[40px] lg:text-[48px] leading-[1.1] mb-6"
            >
              Digital Transformation Solution. 
              <br />
              <span className="block mt-1">Custom Software Development.</span>
              <span className="block mt-1">IT Outsourcing with Expert Talent.</span>
            </h1>

            <div className="mb-8 max-w-[540px]">
              <p className="text-[#4A4A4A] text-[16px] lg:text-[18px] leading-[1.6] mb-2">
                One partner for all your tech evolution, from strategy to execution.
              </p>
              <p className="text-[#0D3268] font-bold text-[16px]">
                #ThinkInnovative #ThinkGeek
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a 
                href="#learn-more" 
                className="btn-primary inline-flex items-center justify-center min-w-[160px] text-center"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Right Image Side */}
          <div className="flex-1 w-full lg:w-auto relative group">
            <div 
              className="relative rounded-[20px] overflow-hidden shadow-card animate-in fade-in slide-in-from-right duration-1000"
            >
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/iPad-Mini-17.png"
                alt="Digital Transformation hands on laptop"
                width={700}
                height={500}
                priority
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Optional Glassmorphism overlay for aesthetics matching the original design feel */}
              <div className="absolute inset-0 bg-navy-900/5 pointer-events-none"></div>
            </div>
            
            {/* Decal / Background Element (Decorative blue circle matching screens) */}
            <div className="absolute -z-10 -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl opacity-50"></div>
          </div>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-white/30 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] bg-blue-100/50 rounded-full blur-[80px] pointer-events-none"></div>
    </section>
  );
};

export default HeroSection;