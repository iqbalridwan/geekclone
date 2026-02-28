import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PageHero from "@/components/ui/page-hero";
import ContactCTA from "@/components/sections/contact-cta";
import { ArrowRight } from 'lucide-react';

export default function WebProjectsPage() {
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
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="Web Projects" 
          subtitle="A showcase of our high-performance and responsive web applications." 
        />
        
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1200px]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div key={index} className="flex flex-col p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow bg-white h-full">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.categories.map((category) => (
                      <span key={category} className="bg-[#F7D12E] text-[#0D3268] text-[10px] font-bold px-2 py-1 rounded-[4px] uppercase tracking-wider">
                        {category}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold text-[#0d3268] mb-4 font-display leading-tight">{project.title}</h3>
                  <p className="text-gray-600 mb-8 flex-grow leading-relaxed">{project.description}</p>
                  <a href={project.link} className="inline-flex items-center text-[#4480ff] font-bold group">
                    Read More <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
