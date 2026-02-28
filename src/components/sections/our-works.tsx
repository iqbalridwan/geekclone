import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  categories: string[];
  link: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, categories, link }) => (
  <div className="flex flex-col group h-full">
    {/* Categories */}
    <div className="flex flex-wrap gap-2 mb-4">
      {categories.map((category, index) => (
        <span
          key={index}
          className="bg-[#F7D12E] text-[#0D3268] text-[12px] font-bold px-3 py-1 rounded-[6px] uppercase tracking-wider"
        >
          {category}
        </span>
      ))}
    </div>

    {/* Title */}
    <h3 className="text-[24px] font-bold text-[#0D3268] mb-4 font-display leading-[1.2]">
      {title}
    </h3>

    {/* Description */}
    <p className="text-[#4A4A4A] text-[16px] leading-[1.6] mb-8 flex-grow">
      {description}
    </p>

    {/* Button */}
    <div>
      <a
        href={link}
        className="inline-flex items-center justify-center bg-[#4480FF] hover:bg-[#3366CC] text-white font-bold py-[12px] px-[24px] rounded-[8px] transition-all duration-300 gap-2 group/btn"
      >
        Read More
        <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
      </a>
    </div>
  </div>
);

const OurWorks: React.FC = () => {
  const projects = [
    {
      title: "Geo-Tagging Data System",
      description: "Beegarden assists villages in Indonesia in building a green economy by promoting biodiversity and cultural...",
      categories: ["Custom Software", "Website"],
      link: "#",
    },
    {
      title: "E-Commerce Website",
      description: "Statue4Heroes is Indonesia Authorized Distributor specializing in Selling Retail and Wholesale Licensed...",
      categories: ["Custom Software", "E-Commerce"],
      link: "#",
    },
    {
      title: "Digital Recap Application",
      description: "PT Batu Ampar Lestari is a company that focuses on sustainable palm oil production. The company is headquartered...",
      categories: ["Custom Software", "Reporting System"],
      link: "#",
    },
  ];

    return (
      <section id="portfolio" className="py-[80px] md:py-[100px] bg-white">

      <div className="container mx-auto px-[1.5rem] max-w-[1200px]">
        {/* Header Section */}
        <div className="text-center mb-[60px]">
          <h2 className="text-[36px] font-bold text-[#0D3268] mb-4 font-display">
            Our Works
          </h2>
          <div className="w-[80px] h-[3px] bg-[#4480FF] mx-auto mb-6"></div>
          <p className="text-[#4A4A4A] text-[16px] max-w-[800px] mx-auto leading-[1.6]">
            The result of our dedication and commitment to developing innovative technology solutions.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[40px] lg:gap-[60px]">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              categories={project.categories}
              link={project.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurWorks;