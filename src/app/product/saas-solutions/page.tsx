import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PageHero from "@/components/ui/page-hero";
import ContactCTA from "@/components/sections/contact-cta";
import Image from "next/image";

export default function SaaSSolutionsPage() {
  const benefits = [
    { title: "Scalable Infrastructure", description: "Our SaaS platform is built to grow with your business, effortlessly handling more users and data." },
    { title: "Subscription Management", description: "Integrated subscription and payment management for a seamless billing experience." },
    { title: "User-Friendly Dashboard", description: "Intuitive interfaces that allow your users to get up and running quickly." },
    { title: "Data Security", description: "Industry-standard security protocols to protect your business and user data." }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="SaaS Solutions" 
          subtitle="Empower your business with scalable, reliable, and user-friendly software as a service." 
        />
        
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1200px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
              <div>
                <h2 className="text-3xl font-bold text-[#0d3268] mb-6 font-display">Drive Business Growth with SaaS</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Software as a Service (SaaS) is a powerful way to deliver your product to a global audience. We provide the technical foundation and ongoing support to help your SaaS venture succeed.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {benefits.map((benefit) => (
                    <div key={benefit.title} className="p-4 border border-gray-100 rounded-xl">
                      <h4 className="font-bold text-[#0d3268] mb-2">{benefit.title}</h4>
                      <p className="text-sm text-gray-500">{benefit.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Web-devices-pana-14.webp"
                  alt="SaaS Solutions"
                  fill
                  style={{ objectFit: 'contain' }}
                />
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
