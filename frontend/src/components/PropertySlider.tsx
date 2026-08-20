"use client";
import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import PropertyCard from './PropertyCard';
import UpcomingCard from './UpcomingCard';

export default function PropertySlider({ properties, cardType = "featured" }: { properties: any[], cardType?: "featured" | "upcoming" }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      const cardWidth = scrollRef.current.children[0].clientWidth;
      const gap = 16;
      
      // If we've reached the end of the scroll container
      if (scrollLeft + clientWidth >= scrollWidth - 5) {
        setActiveIndex(properties.length - 1);
        return;
      }
      
      const index = Math.round(scrollLeft / (cardWidth + gap));
      setActiveIndex(index);
    }
  };

  const scrollTo = (index: number) => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.children[0].clientWidth;
      const gap = 16;
      scrollRef.current.scrollTo({ left: index * (cardWidth + gap), behavior: 'smooth' });
    }
  };

  const scrollLeftBtn = () => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.children[0].clientWidth;
      scrollRef.current.scrollBy({ left: -(cardWidth + 16), behavior: 'smooth' });
    }
  };

  const scrollRightBtn = () => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.children[0].clientWidth;
      scrollRef.current.scrollBy({ left: cardWidth + 16, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full group/slider">
      {/* Left Arrow */}
      <button 
        onClick={scrollLeftBtn}
        className="absolute left-2 top-[40%] -translate-y-1/2 z-10 bg-[#ffffff] border border-[#171717]/10 w-10 h-10 rounded-full items-center justify-center text-[#171717]/50 hover:text-[#171717] hover:border-[#BFA16A] transition-all hidden md:flex opacity-0 group-hover/slider:opacity-100 shadow-xl"
      >
        <ChevronLeft size={20} />
      </button>

      {/* Right Arrow */}
      <button 
        onClick={scrollRightBtn}
        className="absolute right-2 top-[40%] -translate-y-1/2 z-10 bg-[#ffffff] border border-[#171717]/10 w-10 h-10 rounded-full items-center justify-center text-[#171717]/50 hover:text-[#171717] hover:border-[#BFA16A] transition-all hidden md:flex opacity-0 group-hover/slider:opacity-100 shadow-xl"
      >
        <ChevronRight size={20} />
      </button>

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
      <div 
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex overflow-x-auto gap-4 snap-x snap-mandatory pb-4 hide-scrollbar"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {properties.map((prop) => (
          <div key={prop.id} className="min-w-[280px] w-[280px] md:min-w-[320px] md:w-[320px] lg:min-w-[350px] lg:w-[350px] shrink-0 snap-start">
            {cardType === "featured" ? (
              <PropertyCard property={prop} />
            ) : (
              <UpcomingCard property={prop} />
            )}
          </div>
        ))}
      </div>
      
      {/* Pagination Dots */}
      <div className="flex justify-center items-center gap-2 mt-6">
        {properties.map((_, idx) => (
          <button 
            key={idx}
            onClick={() => scrollTo(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${idx === activeIndex ? 'bg-[#BFA16A] w-4' : 'bg-gray-600 w-2 hover:bg-gray-400'}`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
