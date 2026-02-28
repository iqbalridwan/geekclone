import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PageHero from "@/components/ui/page-hero";
import ContactCTA from "@/components/sections/contact-cta";
import Image from "next/image";

export default function MobileDevelopmentPage() {
  const features = [
    {
      title: "iOS & Android Development",
      description: "High-quality native and cross-platform mobile applications for both major mobile ecosystems.",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Web-devices-pana-14.webp"
    },
    {
      title: "Cross-Platform Efficiency",
      description: "Leverage React Native or Flutter to build once and deploy to both platforms without compromising on quality.",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Software-code-testing-pana-15.webp"
    },
    {
      title: "Performance Optimization",
      description: "Smooth animations, fast load times, and efficient memory usage to ensure the best user experience.",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Team-pana-16.webp"
    }
  ];

  const technologies = [
    "React Native", "Flutter", "Swift", "Kotlin", "Firebase", "GraphQL", "REST API"
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="Mobile Development" 
          subtitle="Innovative mobile solutions that keep your business connected with your customers anytime, anywhere." 
        />
        
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1200px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
              <div className="order-2 md:order-1 relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Software-code-testing-pana-15.webp"
                  alt="Mobile Development"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div className="order-1 md:order-2">
                <h2 className="text-3xl font-bold text-[#0d3268] mb-6 font-display">Building Apps for the Modern World</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Mobile presence is crucial in today's digital landscape. We build mobile apps that are intuitive, fast, and feature-rich. From concept to deployment, we ensure your mobile strategy is flawlessly executed.
                </p>
                <div className="flex flex-wrap gap-3">
                  {technologies.map((tech) => (
                    <span key={tech} className="px-4 py-2 bg-blue-50 text-[#4480ff] rounded-full text-sm font-semibold">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, idx) => (
                <div key={idx} className="p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow bg-white text-center">
                  <div className="w-16 h-16 relative mb-6 mx-auto">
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
