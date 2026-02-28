import React from 'react';
import { Phone, Mail, Navigation } from 'lucide-react';

const LocationSection: React.FC = () => {
  return (
    <section className="bg-white py-[80px] md:py-[100px] font-sans">
      <div className="container mx-auto max-w-[1200px] px-6">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-[32px] md:text-[36px] font-bold text-[#0D3268] mb-4 font-display">
            Our Location
          </h2>
          <p className="text-[#4A4A4A] text-[16px] max-w-[600px] mx-auto">
            Visit us and discuss your business technology needs.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 px-4">
          {/* Call Us */}
          <div className="flex items-start">
            <div className="bg-[#E1F3FF] p-4 rounded-[15px] mr-4 flex-shrink-0">
              <Phone className="w-8 h-8 text-[#4480FF]" />
            </div>
            <div>
              <h4 className="text-[18px] font-bold text-[#0D3268] mb-1 font-display">
                Call Us
              </h4>
              <p className="text-[#4A4A4A] text-[15px] font-medium">+628112633681</p>
            </div>
          </div>

          {/* Email Us */}
          <div className="flex items-start">
            <div className="bg-[#E1F3FF] p-4 rounded-[15px] mr-4 flex-shrink-0">
              <Mail className="w-8 h-8 text-[#4480FF]" />
            </div>
            <div>
              <h4 className="text-[18px] font-bold text-[#0D3268] mb-1 font-display">
                Email Us
              </h4>
              <a 
                href="mailto:info@geekgarden.id" 
                className="text-[#4A4A4A] text-[15px] font-medium hover:text-[#4480FF] transition-colors"
              >
                info@geekgarden.id
              </a>
            </div>
          </div>

          {/* Visit Us */}
          <div className="flex items-start">
            <div className="bg-[#E1F3FF] p-4 rounded-[15px] mr-4 flex-shrink-0">
              <Navigation className="w-8 h-8 text-[#4480FF]" />
            </div>
            <div>
              <h4 className="text-[18px] font-bold text-[#0D3268] mb-1 font-display">
                Visit Us
              </h4>
              <p className="text-[#4A4A4A] text-[14px] leading-[1.6]">
                Jl. Kopen Utama, Banteng, Sinduharjo, Ngaglik, Sleman Regency, Special Region of Yogyakarta, Indonesia 55581
              </p>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="w-full h-[450px] rounded-[15px] overflow-hidden shadow-card border border-[#D1E9FF]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.518881223933!2d110.3807530758444!3d-7.73468557666245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5927c8d93c47%3A0xe1f9cd47141f92e5!2sGeekGarden%20Software%20House!5e0!3m2!1sen!2sid!4v1704200000000!5m2!1sen!2sid"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="GeekGarden Location Map"
            className="grayscale-[0.2]"
          ></iframe>
        </div>

        {/* Hashtags */}
        <div className="mt-8 text-center text-[#4480FF]">
          <h3 className="text-[20px] font-bold font-display">
            #ThinkInnovative #ThinkGeek
          </h3>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;