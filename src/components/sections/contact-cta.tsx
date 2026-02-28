'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const ContactCTA = () => {
    return (
      <section id="contact" className="bg-[#0D3268] py-[80px] lg:py-[100px] relative overflow-hidden">

      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          
          {/* Left Content */}
          <div className="w-full lg:w-1/2 text-white">
            <div className="mb-4">
              <span className="text-[#F7D12E] font-bold text-sm lg:text-base">#ThinkInnovative #ThinkGeek</span>
            </div>
            <h2 className="text-white font-display text-[32px] md:text-[40px] lg:text-[48px] font-extrabold leading-[1.1] mb-8">
              Have IT problem?<br />
              Need a solution fast?<br />
              <span className="text-[#F7D12E] block mt-6">Let's talk!</span>
            </h2>
          </div>

          {/* Right Content - Contact Form Box */}
          <div className="w-full lg:w-[450px]">
            <div className="bg-[#F7D12E] p-8 lg:p-10 rounded-[15px] shadow-card">
              <h3 className="text-[#0D3268] font-bold text-xl mb-6 text-center">
                Let's talk with our expert
              </h3>
              
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input 
                    type="text" 
                    placeholder="Name" 
                    className="bg-white border-none rounded-[8px] h-[50px] placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#4480FF]"
                  />
                  <Input 
                    type="text" 
                    placeholder="Company" 
                    className="bg-white border-none rounded-[8px] h-[50px] placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#4480FF]"
                  />
                </div>
                
                <Input 
                  type="email" 
                  placeholder="Email" 
                  className="bg-white border-none rounded-[8px] h-[50px] placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#4480FF]"
                />
                
                <Textarea 
                  placeholder="Message" 
                  className="bg-white border-none rounded-[8px] min-h-[120px] placeholder:text-gray-400 focus-visible:ring-1 focus-visible:ring-[#4480FF] resize-none"
                />
                
                <Button 
                  type="submit"
                  className="w-full bg-[#4480FF] hover:bg-[#3366cc] text-white font-bold h-[50px] rounded-[8px] transition-all duration-300 shadow-lg"
                >
                  Send
                </Button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
