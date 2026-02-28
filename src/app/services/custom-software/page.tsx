import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PageHero from "@/components/ui/page-hero";
import ContactCTA from "@/components/sections/contact-cta";
import Image from "next/image";

export default function CustomSoftwarePage() {
  const features = [
    {
      title: "Business Process Automation",
      description: "Automate complex workflows and manual tasks to increase efficiency and reduce operational costs.",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Web-devices-pana-14.webp"
    },
    {
      title: "Scalable Enterprise Solutions",
      description: "Robust and secure software systems designed to grow and evolve with your business.",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Software-code-testing-pana-15.webp"
    },
    {
      title: "Legacy System Modernization",
      description: "Modernize your existing software architecture without disrupting your current business operations.",
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Team-pana-16.webp"
    }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="Custom Software Development" 
          subtitle="Software solutions that are built precisely for your unique business needs and challenges." 
        />
        
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1200px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
              <div>
                <h2 className="text-3xl font-bold text-[#0d3268] mb-6 font-display">Your Vision, Our Implementation</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Off-the-shelf software often falls short of meeting specific business requirements. We specialize in building custom software from the ground up that addresses your specific pain points and empowers your business growth.
                </p>
                <ul className="space-y-3">
                  {["Needs Analysis", "System Design", "Agile Development", "Post-Launch Support"].map((step) => (
                    <li key={step} className="flex items-center gap-3 text-[#0d3268] font-medium">
                      <span className="w-2 h-2 bg-[#4480ff] rounded-full"></span>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Team-pana-16.webp"
                  alt="Custom Software"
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
