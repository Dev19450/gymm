'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { Sparkles, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryItem {
  id: string;
  category: 'Interior' | 'Equipment' | 'Workout Area' | 'Cardio Zone' | 'Strength Zone' | 'Locker Room' | 'Group Classes';
  title: string;
  image: string;
}

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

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
      image: "/images/power strength.jpeg",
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
      category: 'Cardio Zone',
      title: 'Performance Stationary Sprint Bikes',
      image: "/images/gym/bicycle.jpg",
    },
    {
      id: '7',
      category: 'Group Classes',
      title: 'HIIT Conditioning Studio Session',
      image: "/images/yoga.jpeg",
    },
    {
      id: '8',
      category: 'Locker Room',
      title: 'Executive Italian Marble Locker Suite',
      image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: '9',
      category: 'Interior',
      title: 'Recovery Lounge & Infrared Sauna Pods',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: '10',
      category: 'Equipment',
      title: 'Precision Dual Cable Crossover Station',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: '11',
      category: 'Strength Zone',
      title: 'Heavy Barbell & Iron Deadlift Stage',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: '12',
      category: 'Workout Area',
      title: 'Functional Sprint Turf & Kettlebell Zone',
      image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: '13',
      category: 'Cardio Zone',
      title: 'Endurance Cardio Amphitheatre',
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: '14',
      category: 'Group Classes',
      title: 'Mindful Yoga & Athletic Flow Studio',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: '15',
      category: 'Workout Area',
      title: 'Pro Dumbbell Bench Training Bay',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
    },
    {
      id: '16',
      category: 'Equipment',
      title: 'Calibrated Olympic Discs & Barbell Rack',
      image: 'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, offsetWidth } = scrollRef.current;
    const cardEl = scrollRef.current.firstElementChild as HTMLElement | null;
    const cardWidth = cardEl ? cardEl.offsetWidth + 16 : offsetWidth * 0.85;
    const index = Math.round(scrollLeft / cardWidth);
    setActiveSlide(Math.min(Math.max(0, index), filteredItems.length - 1));
  };

  const scrollPrev = () => {
    if (!scrollRef.current) return;
    const cardEl = scrollRef.current.firstElementChild as HTMLElement | null;
    const step = cardEl ? cardEl.offsetWidth + 16 : 300;
    scrollRef.current.scrollBy({ left: -step, behavior: 'smooth' });
  };

  const scrollNext = () => {
    if (!scrollRef.current) return;
    const cardEl = scrollRef.current.firstElementChild as HTMLElement | null;
    const step = cardEl ? cardEl.offsetWidth + 16 : 300;
    scrollRef.current.scrollBy({ left: step, behavior: 'smooth' });
  };

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    const cardEl = scrollRef.current.firstElementChild as HTMLElement | null;
    const step = cardEl ? cardEl.offsetWidth + 16 : 300;
    scrollRef.current.scrollTo({ left: index * step, behavior: 'smooth' });
  };

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-[#08070D] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/5 border border-[#A855F7]/30 text-[10px] sm:text-xs font-bold text-[#A855F7] uppercase tracking-wider">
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
                onClick={() => {
                  setActiveCategory(cat);
                  setActiveSlide(0);
                  if (scrollRef.current) scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                }}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold rounded-full transition-all ${activeCategory === cat
                  ? 'bg-[#A855F7] text-white shadow-[0_0_15px_rgba(168,85,247,0.5)]'
                  : 'bg-white/5 text-[#E7DBEF]/70 hover:bg-white/10'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Mobile/Tablet Swipe Hint & Arrows */}
          <div className="lg:hidden flex items-center justify-between pt-3 px-1">
            <span className="text-[11px] text-[#E7DBEF]/60 font-medium">Swipe to browse photos</span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={scrollPrev}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white active:scale-95 transition-all"
                aria-label="Previous Photo"
              >
                <ChevronLeft className="w-4 h-4 text-[#A855F7]" />
              </button>
              <button
                onClick={scrollNext}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white active:scale-95 transition-all"
                aria-label="Next Photo"
              >
                <ChevronRight className="w-4 h-4 text-[#A855F7]" />
              </button>
            </div>
          </div>
        </div>

        {/* Gallery Grid: Responsive Carousel on Mobile/Tablet (< 1024px), Desktop Grid (>= 1024px) */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex lg:grid lg:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-smooth no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 py-2"
        >
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="w-[84vw] max-w-[320px] sm:w-[46vw] sm:max-w-[360px] md:w-[44vw] md:max-w-[380px] shrink-0 snap-center lg:w-auto lg:max-w-none lg:shrink relative h-56 sm:h-64 rounded-3xl overflow-hidden glass-card border border-white/10 group cursor-pointer"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08070D] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

              <div className="absolute top-3 right-3 p-2 rounded-full bg-[#08070D]/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-4">
                <span className="text-[9px] sm:text-[10px] font-extrabold uppercase text-[#A855F7] tracking-wider block">
                  {item.category}
                </span>
                <h4 className="font-heading font-bold text-xs sm:text-sm text-white line-clamp-1">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile & Tablet Pagination Dots */}
        {filteredItems.length > 1 && (
          <div className="lg:hidden flex items-center justify-center gap-1.5 pt-4">
            {filteredItems.map((_, idx) => (
              <button
                key={idx}
                onClick={() => scrollToIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${activeSlide === idx
                  ? 'w-6 bg-[#A855F7]'
                  : 'w-1.5 bg-white/20 hover:bg-white/40'
                  }`}
                aria-label={`Go to photo ${idx + 1}`}
              />
            ))}
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="relative max-w-4xl w-full bg-[#08070D] border border-white/20 rounded-3xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white z-10"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative h-[300px] xs:h-[400px] sm:h-[500px] w-full">
              <Image
                src={lightboxImage.image}
                alt={lightboxImage.title}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 900px"
              />
            </div>

            <div className="p-4 sm:p-6 bg-white/5 border-t border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] sm:text-xs font-bold uppercase text-[#A855F7] tracking-wider block">
                  {lightboxImage.category}
                </span>
                <h3 className="font-heading font-bold text-sm sm:text-lg text-white">
                  {lightboxImage.title}
                </h3>
              </div>

              <span className="text-xs text-[#E7DBEF]/60 font-medium">Absolute Fitness Gallery</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
