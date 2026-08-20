"use client";

import { useState, useRef, useEffect } from 'react';
import { Search, ShieldCheck, UserCheck, Lock, ChevronDown, Check } from 'lucide-react';

const CustomDropdown = ({ label, options, defaultValue, className = "" }: { label: string, options: string[], defaultValue: string, className?: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(defaultValue);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={`relative px-6 py-4 group hover:bg-gray-50 transition-colors cursor-pointer ${className}`} ref={dropdownRef} onClick={() => setIsOpen(!isOpen)}>
      <label className="block text-[9px] text-gray-600 uppercase font-black tracking-widest mb-1">{label}</label>
      <div className="flex items-center justify-between">
        <span className="text-[15px] font-bold text-[#1a1e26]">{selected}</span>
        <ChevronDown size={14} className={`text-gray-600 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#BFA16A]' : 'group-hover:text-[#BFA16A]'}`} />
      </div>
      
      {isOpen && (
        <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in zoom-in-95 duration-200 min-w-[200px]">
          {options.map((opt) => (
            <div 
              key={opt}
              className={`px-6 py-3 text-sm flex items-center justify-between transition-colors ${selected === opt ? 'text-[#BFA16A] font-bold bg-[#BFA16A]/5' : 'text-gray-600 font-medium hover:bg-gray-50 hover:text-black'}`}
              onClick={(e) => {
                e.stopPropagation();
                setSelected(opt);
                setIsOpen(false);
              }}
            >
              {opt}
              {selected === opt && <Check size={14} />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default function Hero({ heroData }: { heroData?: any }) {
  if (!heroData) {
    return (
      <section className="relative h-screen flex flex-col justify-center items-center pt-20 bg-[#F8F6F2]">
        <div className="w-8 h-8 border-4 border-[#BFA16A] border-t-transparent rounded-full animate-spin"></div>
      </section>
    );
  }

  return (
    <section className="relative h-screen flex flex-col justify-center items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/90 via-[#0a0a0a]/50 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/50 via-transparent to-transparent z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#F8F6F2] via-[#F8F6F2]/80 to-transparent z-10" />
        {heroData?.cover_image && (
          <img
            src={`http://localhost:8002${heroData.cover_image}`}
            alt="Hero Background"
            className="w-full h-full object-cover scale-105 animate-slow-zoom"
          />
        )}
      </div>

      <div className="w-full relative z-20 px-[5%] text-left mt-20 md:mt-0">
        <div className="max-w-4xl mx-auto md:mx-0">
          <p className="text-[#BFA16A] font-bold tracking-[0.3em] text-[10px] md:text-xs uppercase mb-6 animate-fade-in-up drop-shadow-md">
            {heroData?.tagline}
          </p>
          <div 
            className="text-[48px] md:text-[48px] font-black mb-8 leading-[1.1] animate-fade-in-up delay-100 tracking-tight text-white hero-heading-html drop-shadow-2xl"
            dangerouslySetInnerHTML={{ __html: heroData?.heading || "" }}
          />
          <div 
            className="text-base md:text-xl text-white/90 mb-12 max-w-2xl animate-fade-in-up delay-200 leading-relaxed font-light hero-subtitle-html drop-shadow-lg"
            dangerouslySetInnerHTML={{ __html: heroData?.subtitle || "" }}
          />

          <div className="flex flex-col sm:flex-row gap-5 mb-10 animate-fade-in-up delay-300">
            {heroData?.whatsapp_link ? (
              <a href={heroData.whatsapp_link} target="_blank" rel="noreferrer" className="bg-[#28C76F] hover:bg-[#20ba5a] text-white px-10 py-4 rounded-sm font-bold text-sm flex items-center justify-center gap-3 transition-all">
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></svg>
                {heroData.whatsapp_text}
              </a>
            ) : (
              <button className="bg-[#28C76F] hover:bg-[#20ba5a] text-white px-10 py-4 rounded-sm font-bold text-sm flex items-center justify-center gap-3 transition-all">
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></svg>
                {heroData?.whatsapp_text}
              </button>
            )}
            
            {heroData?.download_link ? (
              <a href={heroData.download_link} target="_blank" rel="noreferrer" className="flex items-center justify-center border border-white/30 bg-white/5 backdrop-blur-md px-8 py-4 rounded-full font-bold text-sm hover:bg-white/10 hover:border-white/50 transition-all duration-300 transform hover:-translate-y-1 text-white shadow-lg">
                {heroData.download_text}
              </a>
            ) : (
              <button className="flex items-center justify-center border border-white/30 bg-white/5 backdrop-blur-md px-8 py-4 rounded-full font-bold text-sm hover:bg-white/10 hover:border-white/50 transition-all duration-300 transform hover:-translate-y-1 text-white shadow-lg">
                {heroData?.download_text}
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-8 mb-8 animate-fade-in-up delay-300">
            {(heroData?.badges ? heroData.badges.split(',') : []).map((badge: string, index: number) => {
              const icons = [ShieldCheck, UserCheck, Lock];
              const Icon = icons[index % icons.length];
              const isLast = index === (heroData?.badges ? heroData.badges.split(',').length : 0) - 1;
              
              return (
                <div key={index} className="flex items-center gap-8">
                  <div className="flex items-center gap-2.5 text-[12px] font-bold tracking-[0.1em] text-white uppercase">
                    <Icon size={16} className="text-[#BFA16A]" />
                    {badge.trim()}
                  </div>
                  {!isLast && (
                    <div className="w-[1px] h-4 bg-white/20 hidden md:block" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Search Bar - Centered and Refined */}
      <div className="w-full relative z-30 px-[5%] animate-fade-in-up delay-400 flex justify-center">
        <div className="bg-white p-3 md:p-4 rounded-xl w-full max-w-6xl shadow-2xl mx-auto flex flex-col md:flex-row items-center gap-2 md:gap-0 border border-black/5">
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 w-full">
            <CustomDropdown 
              label="Budget (AED)" 
              options={["Any Budget", "Under 1M", "1M - 2.5M", "2.5M - 5M"]} 
              defaultValue="Any Budget" 
              className="md:border-r border-gray-200 rounded-l-xl" 
            />
            <CustomDropdown 
              label="Property Type" 
              options={["All Types", "Apartment", "Villa", "Townhouse"]} 
              defaultValue="All Types" 
              className="md:border-r border-gray-200" 
            />
            <CustomDropdown 
              label="Bedrooms" 
              options={["Any", "1 BR", "2 BR", "3 BR"]} 
              defaultValue="Any" 
              className="md:border-r border-gray-200" 
            />
            <CustomDropdown 
              label="Status" 
              options={["All Status", "Off-Plan", "Ready"]} 
              defaultValue="All Status" 
              className="md:rounded-r-xl" 
            />
          </div>

          <button className="bg-[#BFA16A] hover:bg-[#A88B5A] text-white font-bold py-5 px-10 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 group w-full md:w-auto md:ml-4 whitespace-nowrap shadow-lg hover:shadow-[#BFA16A]/30">
            <Search size={18} className="group-hover:scale-110 transition-transform" />
            <span className="uppercase tracking-[0.1em] text-[11px]">Search Properties</span>
          </button>
        </div>
      </div>
    </section>
  );
}
