import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import PageHero from "@/components/ui/page-hero";
import ContactCTA from "@/components/sections/contact-cta";
import Image from "next/image";
import { Calendar } from 'lucide-react';

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/outsource-senior-programmer-300x200-22.jpg",
      category: "Business",
      title: "Outsource Senior Programmer vs In-House: Pilih yang Mana?",
      date: "June 11, 2025",
      excerpt: "Di era digital yang bergerak cepat, keputusan antara mempekerjakan senior programmer secara in-house..."
    },
    {
      id: 2,
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/outsource-it-director-300x200-23.jpg",
      category: "Business",
      title: "Cara Outsource IT Director: Panduan Lengkap dari Seleksi hingga Governance",
      date: "June 10, 2025",
      excerpt: "Outsource IT Director atau fractional CIO adalah model pemanfaatan kepemimpinan TI tingkat eksekutif..."
    },
    {
      id: 3,
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/outsource-junior-progammer-300x200-24.jpg",
      category: "Business",
      title: "Cara Outsource Junior Programmer: Panduan Lengkap dari Sourcing hingga Mentoring",
      date: "June 4, 2025",
      excerpt: "Outsourcing junior programmer adalah strategi yang semakin populer dalam dunia IT. Bagi CIO, CTO, dan..."
    }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main>
        <PageHero 
          title="Insight Blog" 
          subtitle="Stay updated with the latest trends and insights in the world of technology." 
        />
        
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-[1200px]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow flex flex-col h-full">
                  <div className="relative aspect-video">
                    <Image src={post.image} alt={post.title} fill style={{ objectFit: 'cover' }} />
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="mb-4">
                      <span className="bg-[#F7D12E] text-[#0D3268] text-[10px] font-bold px-2 py-1 rounded-[4px] uppercase tracking-wider">
                        {post.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#0d3268] mb-3 font-display leading-tight">{post.title}</h3>
                    <div className="flex items-center text-gray-400 text-xs mb-4">
                      <Calendar className="w-3 h-3 mr-2" />
                      <span>{post.date}</span>
                    </div>
                    <p className="text-gray-600 mb-6 flex-grow leading-relaxed line-clamp-3">{post.excerpt}</p>
                    <a href="#" className="inline-block px-6 py-2 bg-[#4480ff] text-white font-bold rounded-lg text-sm transition-colors hover:bg-[#3366cc] text-center">
                      Read More
                    </a>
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
