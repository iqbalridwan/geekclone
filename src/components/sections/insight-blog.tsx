import React from 'react';
import Image from 'next/image';
import { Calendar } from 'lucide-react';

interface BlogPost {
  id: number;
  image: string;
  category: string;
  title: string;
  date: string;
  excerpt: string;
}

const blogPosts: BlogPost[] = [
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

export default function InsightBlog() {
    return (
      <section id="insight" className="bg-[#E1F3FF] py-[80px] md:py-[100px] font-sans">

      <div className="container mx-auto px-6 max-w-[1240px]">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-[32px] md:text-[36px] font-bold text-[#0D3268] mb-4 font-display">
            Insight Blog
          </h2>
          <p className="text-[#4A4A4A] text-[16px]">
            Our insights for your guide to your greater understanding.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
          {blogPosts.map((post) => (
            <div 
              key={post.id} 
              className="bg-white rounded-[15px] overflow-hidden shadow-card card-hover flex flex-col h-full"
            >
              {/* Featured Image */}
              <div className="relative w-full h-[200px]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  className="transition-transform duration-300 hover:scale-105"
                />
              </div>

              {/* Card Content */}
              <div className="p-[25px] flex flex-col flex-grow">
                {/* Category Tag */}
                <div className="mb-4">
                  <span className="bg-[#F7D12E] text-[#0D3268] text-[12px] font-bold px-3 py-1 rounded-[5px] uppercase tracking-wider">
                    {post.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-[18px] md:text-[20px] font-bold text-[#0D3268] leading-[1.3] mb-3 font-display">
                  <a href="#" className="hover:text-[#4480FF] transition-colors">
                    {post.title}
                  </a>
                </h3>

                {/* Date */}
                <div className="flex items-center text-[#737373] text-[12px] mb-4">
                  <Calendar className="w-3 h-3 mr-2" />
                  <span>{post.date}</span>
                </div>

                {/* Excerpt */}
                <p className="text-[#4A4A4A] text-[14px] leading-[1.6] mb-6 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Read More Button */}
                <div className="mt-auto">
                  <a 
                    href="#" 
                    className="inline-block bg-[#4480FF] text-white text-[14px] font-bold px-6 py-2 rounded-[8px] transition-all hover:bg-[#3366CC] hover:-translate-y-1 shadow-md"
                  >
                    Read More
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}