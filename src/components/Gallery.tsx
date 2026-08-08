'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sparkles, Maximize2, X } from 'lucide-react';

interface GalleryItem {
  id: string;
  category: 'Interior' | 'Equipment' | 'Workout Area' | 'Cardio Zone' | 'Strength Zone' | 'Locker Room' | 'Group Classes';
  title: string;
  image: string;
}

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);

  const categories = [
    'All',
    'Interior',
    'Equipment',
    'Workout Area',
    'Cardio Zone',
    'Strength Zone',
    'Locker Room',
    'Group Classes',
  ];

  const galleryItems: GalleryItem[] = [
    {
      id: '1',
      category: 'Interior',
      title: 'Main Athletic Atrium & Neon Lighting',
      image: "/images/gym/dumble.jpg",
    },
    {
      id: '2',
      category: 'Equipment',
      title: 'Plate-Loaded Hammer Strength Rack',
      image: "/images/gym/smith.jpg",
    },
    {
      id: '3',
      category: 'Workout Area',
      title: 'Freeweight Dumbbell Bay (up to 150 lbs)',
      image: "/images/gym/dumble.jpg",
    },
    {
      id: '4',
      category: 'Cardio Zone',
      title: 'Curved Performance Treadmills & Ergometers',
      image: "/images/gym/tradmill.jpg",
    },
    {
      id: '5',
      category: 'Strength Zone',
      title: 'Olympic Lifting Platforms & Bumper Plates',
      image: "/images/gym/power.jpg",
    },
    {
      id: '6',
      category: 'Locker Room',
      title: 'Executive Italian Marble Locker Suite',
      image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: '7',
      category: 'Group Classes',
      title: 'HIIT Conditioning Studio Session',
      image: "/images/yoga.jpeg",
    },
    {
      id: '8',
      category: 'Interior',
      title: 'Recovery Lounge & Infrared Sauna Pods',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80',
    },
  ];

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#0B0910] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/5 border border-[#A56ABD]/30 text-[10px] sm:text-xs font-bold text-[#A56ABD] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Visual Experience</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Gym <span className="text-gradient-purple">Gallery</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#E7DBEF]/80 max-w-2xl mx-auto">
            Immerse yourself in our cinematic dark aesthetic and world-class athletic facilities.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 pt-3 sm:pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold rounded-full transition-all ${activeCategory === cat
                  ? 'bg-[#A56ABD] text-white shadow-[0_0_15px_rgba(165,106,189,0.5)]'
                  : 'bg-white/5 text-[#E7DBEF]/70 hover:bg-white/10'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="relative h-56 sm:h-64 rounded-3xl overflow-hidden glass-card border border-white/10 group cursor-pointer"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0910] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

              <div className="absolute top-3 right-3 p-2 rounded-full bg-[#0B0910]/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-4">
                <span className="text-[9px] sm:text-[10px] font-extrabold uppercase text-[#A56ABD] tracking-wider block">
                  {item.category}
                </span>
                <h4 className="font-heading font-bold text-xs sm:text-sm text-white line-clamp-1">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/90 backdrop-blur-xl">
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2.5 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 text-white z-50"
            aria-label="Close image lightbox"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <div className="relative w-full max-w-4xl h-[55vh] xs:h-[65vh] sm:h-[75vh] rounded-3xl overflow-hidden border border-white/20">
            <Image
              src={lightboxImage.image}
              alt={lightboxImage.title}
              fill
              className="object-contain"
              sizes="(max-width: 1024px) 100vw, 1200px"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-[#0B0910] via-[#0B0910]/80 to-transparent text-center">
              <span className="text-[10px] sm:text-xs font-bold text-[#A56ABD] uppercase tracking-wider block">
                {lightboxImage.category}
              </span>
              <h3 className="font-heading font-extrabold text-base sm:text-xl md:text-2xl text-white mt-1">
                {lightboxImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

