'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';

/**
 * GeekGarden Video Section
 * Features a playlist on the left and a responsive YouTube player on the right.
 * Styled to match the light theme with rounded corners and soft shadows.
 */

interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  youtubeId: string;
}

const videoData: VideoItem[] = [
  {
    id: '1',
    title: 'GeekGarden: Empowering Businesses Through Digital Transformation Solution',
    thumbnail: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/maxresdefault-25.jpg',
    youtubeId: 'qWmsH9bI_Xk',
  },
  {
    id: '2',
    title: 'GeekGarden Services',
    thumbnail: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/maxresdefault-26.jpg',
    youtubeId: 'L8E8c09C96E',
  },
  {
    id: '3',
    title: 'Human Resources Information System - Performatrix™ HRIS',
    thumbnail: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/maxresdefault-25.jpg',
    youtubeId: 'y-m4iS7I0nQ',
  },
  {
    id: '4',
    title: 'Job Listing Solution: JoinGeek™ Admin',
    thumbnail: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/maxresdefault-26.jpg',
    youtubeId: 'j8e_m-R09p4',
  },
  {
    id: '5',
    title: 'Demo Geek Enterprise System (GES)',
    thumbnail: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/maxresdefault-25.jpg',
    youtubeId: 'z_N39nI60vY',
  },
  {
    id: '6',
    title: 'IA UGM x GeekGarden: Node.js Coding Jam 2024',
    thumbnail: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/maxresdefault-26.jpg',
    youtubeId: 'kP_z8iJ9D40',
  },
  {
    id: '7',
    title: 'GG Node Jam: Kompetisi Pemrograman Virtual Untuk Mengasah Keterampilan Node.js.',
    thumbnail: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/maxresdefault-25.jpg',
    youtubeId: 'w7_sN-L0MWA',
  },
  {
    id: '8',
    title: 'TECH TALK? Berbagi Informasi dan Pengalaman Bersama GeekGarden!',
    thumbnail: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/b51e90b3-668c-411b-ae7c-3b6640029d47-geekgarden-id/assets/images/maxresdefault-26.jpg',
    youtubeId: 'v8_m4I7Y6Ew',
  }
];

export default function VideoGallery() {
  const [activeVideo, setActiveVideo] = useState<VideoItem>(videoData[0]);

  return (
    <section className="bg-[#E1F3FF] py-16 md:py-20 font-sans">
      <div className="container max-w-[1240px] px-4 mx-auto">
        <div className="bg-white rounded-[15px] overflow-hidden shadow-[0px_10px_30px_rgba(13,50,104,0.08)] flex flex-col md:flex-row h-full md:h-[500px]">
          {/* Playlist Sidebar */}
          <div className="w-full md:w-[350px] flex flex-col exploration-playlist">
            <div className="p-5 border-b border-[#D1E9FF] flex justify-between items-center bg-white sticky top-0 z-10">
              <h3 className="text-[18px] font-bold text-[#0D3268] m-0">GeekGarden Video</h3>
              <span className="text-[12px] font-semibold text-[#737373]">13 Videos</span>
            </div>
            
            <div className="overflow-y-auto flex-grow custom-scrollbar">
              {videoData.map((video) => (
                <button
                  key={video.id}
                  onClick={() => setActiveVideo(video)}
                  className={`w-full flex items-center gap-3 p-4 text-left transition-colors hover:bg-[#f5f9ff] border-b border-[#f0f7ff] group ${
                    activeVideo.id === video.id ? 'bg-[#f0f7ff]' : ''
                  }`}
                >
                  <div className="relative flex-shrink-0 w-[60px] h-[35px] rounded-sm overflow-hidden bg-gray-200">
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-3 h-3 text-white fill-white" />
                    </div>
                  </div>
                  <p className={`text-[13px] leading-[1.3] font-medium transition-colors ${
                    activeVideo.id === video.id ? 'text-[#4480FF]' : 'text-[#4A4A4A]'
                  } line-clamp-2`}>
                    {video.title}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Video Player Display */}
          <div className="flex-grow relative bg-black min-h-[250px] md:min-h-0">
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=0&rel=0`}
              title={activeVideo.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #d1e9ff;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #4480ff;
        }
      `}</style>
    </section>
  );
}
