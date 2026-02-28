import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PageHero from "@/components/ui/page-hero";
import ContactCTA from "@/components/sections/contact-cta";
import Image from "next/image";

export default function UIUXDesignPage() {
  const process = [
    { title: "User Research", description: "Understanding user needs and pain points to inform design decisions." },
    { title: "Wireframing", description: "Creating initial sketches and blueprints to map out user flows." },
    { title: "Prototyping", description: "Building interactive prototypes to test ideas and gather feedback." },
    { title: "Visual Design", description: "Applying aesthetics, color, and typography to create a polished product." }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="UI/UX Design" 
          subtitle="Creating intuitive, visually stunning, and user-centered designs for your digital products." 
        />
        
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1200px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
              <div className="order-2 md:order-1 relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Web-devices-pana-14.webp"
                  alt="UI/UX Design"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div className="order-1 md:order-2">
                <h2 className="text-3xl font-bold text-[#0d3268] mb-6 font-display">Design That Speaks to Your Users</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Great design is more than just how something looks; it's about how it works and how it makes the user feel. Our designer team focuses on crafting seamless experiences that drive engagement and satisfaction.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {process.map((step) => (
                    <div key={step.title} className="p-4 border border-gray-100 rounded-xl">
                      <h4 className="font-bold text-[#0d3268] mb-2">{step.title}</h4>
                      <p className="text-sm text-gray-500">{step.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
