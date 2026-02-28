import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PageHero from "@/components/ui/page-hero";
import ContactCTA from "@/components/sections/contact-cta";
import Image from "next/image";

export default function ITManpowerPage() {
  const roles = [
    { title: "Frontend Developers", description: "Expertise in React, Next.js, and modern UI technologies." },
    { title: "Backend Developers", description: "Skilled in Node.js, Python, and scalable server architectures." },
    { title: "Mobile App Developers", description: "Proficiency in Flutter and React Native for mobile applications." },
    { title: "UI/UX Designers", description: "Experienced in crafting user-centered designs and prototypes." },
    { title: "Quality Assurance", description: "Ensuring your software is bug-free and meets the highest standards." },
    { title: "Project Managers", description: "Experienced in managing agile development and project delivery." }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="IT Manpower Services" 
          subtitle="Hire top-tier IT talent to augment your existing team and accelerate your project." 
        />
        
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1200px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
              <div className="order-2 md:order-1 relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/Mobile-Team-pana-16.webp"
                  alt="IT Manpower"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div className="order-1 md:order-2">
                <h2 className="text-3xl font-bold text-[#0d3268] mb-6 font-display">Expert IT Talent at Your Service</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Finding and hiring specialized IT talent can be time-consuming and challenging. We provide flexible IT manpower sharing services that allow you to quickly scale your team with pre-vetted, professional developers and designers.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {roles.map((role) => (
                    <div key={role.title} className="p-4 border border-gray-100 rounded-xl">
                      <h4 className="font-bold text-[#0d3268] mb-2">{role.title}</h4>
                      <p className="text-sm text-gray-500">{role.description}</p>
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
