import React from 'react';

interface PageHeroProps {
  title: string;
  subtitle?: string;
}

const PageHero: React.FC<PageHeroProps> = ({ title, subtitle }) => {
  return (
    <section className="bg-[#0d3268] text-white pt-[120px] pb-[60px] lg:pt-[150px] lg:pb-[100px] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-500/10 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 max-w-[1240px] relative z-10">
        <h1 className="text-4xl lg:text-6xl font-bold mb-4">{title}</h1>
        {subtitle && (
          <p className="text-lg lg:text-xl text-blue-100 max-w-2xl">{subtitle}</p>
        )}
      </div>
    </section>
  );
};

export default PageHero;