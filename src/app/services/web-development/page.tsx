import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PageHero from "@/components/ui/page-hero";
import ContactCTA from "@/components/sections/contact-cta";
import Image from "next/image";

export default function WebDevelopmentPage() {
  const features = [
    {
      title: "Custom Web Application",
      description: "Tailor-made web solutions designed to meet your specific business requirements and workflows.",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Web-devices-pana-14.webp"
    },
    {
      title: "Responsive Design",
      description: "Ensure your website looks and functions perfectly across all devices, from desktops to mobile phones.",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Software-code-testing-pana-15.webp"
    },
    {
      title: "E-commerce Solutions",
      description: "Robust and secure online stores with integrated payment gateways and inventory management.",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Team-pana-16.webp"
    }
  ];

  const technologies = [
    "Next.js", "React", "Node.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Supabase"
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="Web Development" 
          subtitle="Empower your business with cutting-edge, high-performance web applications built for scale and speed." 
        />
        
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1200px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
              <div>
                <h2 className="text-3xl font-bold text-[#0d3268] mb-6 font-display">Crafting Next-Generation Web Experiences</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Our web development team combines technical expertise with creative vision to deliver web applications that are not just functional, but also delightful to use. We stay at the forefront of technology to ensure your digital presence is modern, secure, and future-proof.
                </p>
                <div className="flex flex-wrap gap-3">
                  {technologies.map((tech) => (
                    <span key={tech} className="px-4 py-2 bg-blue-50 text-[#4480ff] rounded-full text-sm font-semibold">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Web-devices-pana-14.webp"
                  alt="Web Development"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, idx) => (
                <div key={idx} className="p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow bg-white">
                  <div className="w-16 h-16 relative mb-6">
                    <Image src={feature.icon} alt={feature.title} fill style={{ objectFit: 'contain' }} />
                  </div>
                  <h3 className="text-xl font-bold text-[#0d3268] mb-4 font-display">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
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
