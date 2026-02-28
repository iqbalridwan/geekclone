import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PageHero from "@/components/ui/page-hero";
import ContactCTA from "@/components/sections/contact-cta";
import Image from "next/image";

export default function OurTeamPage() {
  const teamMembers = [
    { name: "John Doe", role: "CEO", photo: "https://i.pravatar.cc/150?u=1" },
    { name: "Jane Smith", role: "CTO", photo: "https://i.pravatar.cc/150?u=2" },
    { name: "Michael Lee", role: "Lead Developer", photo: "https://i.pravatar.cc/150?u=3" },
    { name: "Sarah Brown", role: "UI/UX Designer", photo: "https://i.pravatar.cc/150?u=4" }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="Our Team" 
          subtitle="The dedicated and professional team behind GeekGarden." 
        />
        
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1200px]">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-[#0d3268] mb-4 font-display">Meet the Experts</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our team is composed of passionate and experienced professionals who are committed to delivering the best software solutions for our clients.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {teamMembers.map((member) => (
                <div key={member.name} className="text-center">
                  <div className="relative w-32 h-32 mx-auto mb-4 overflow-hidden rounded-full">
                    <Image src={member.photo} alt={member.name} fill style={{ objectFit: 'cover' }} />
                  </div>
                  <h4 className="font-bold text-[#0d3268] mb-1">{member.name}</h4>
                  <p className="text-sm text-gray-500">{member.role}</p>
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
