import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PageHero from "@/components/ui/page-hero";
import ContactCTA from "@/components/sections/contact-cta";
import Image from "next/image";
import { Calendar, MapPin } from 'lucide-react';

export default function EventsPage() {
  const events = [
    {
      id: 1,
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/outsource-senior-programmer-300x200-22.jpg",
      title: "Tech Conference 2026",
      date: "August 15, 2026",
      location: "Jakarta, Indonesia",
      description: "Join us for a deep dive into the future of technology and innovation."
    },
    {
      id: 2,
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/outsource-it-director-300x200-23.jpg",
      title: "GeekGarden Workshop: Flutter",
      date: "September 10, 2026",
      location: "Online",
      description: "A hands-on workshop on building cross-platform mobile apps with Flutter."
    },
    {
      id: 3,
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/outsource-junior-progammer-300x200-24.jpg",
      title: "Startup Founders Meetup",
      date: "October 5, 2026",
      location: "Yogyakarta, Indonesia",
      description: "Networking and sharing insights for startup founders and enthusiasts."
    }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="Events" 
          subtitle="Join us for exciting events, workshops, and conferences." 
        />
        
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1200px]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((event) => (
                <div key={event.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow flex flex-col h-full">
                  <div className="relative aspect-video">
                    <Image src={event.image} alt={event.title} fill style={{ objectFit: 'cover' }} />
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-[#0d3268] mb-4 font-display leading-tight">{event.title}</h3>
                    <div className="flex items-center text-gray-500 text-sm mb-2">
                      <Calendar className="w-4 h-4 mr-2 text-[#4480ff]" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center text-gray-500 text-sm mb-4">
                      <MapPin className="w-4 h-4 mr-2 text-[#4480ff]" />
                      <span>{event.location}</span>
                    </div>
                    <p className="text-gray-600 mb-6 flex-grow leading-relaxed line-clamp-3">{event.description}</p>
                    <button className="px-6 py-2 bg-[#4480ff] text-white font-bold rounded-lg text-sm transition-colors hover:bg-[#3366cc]">Register Now</button>
                  </div>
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
