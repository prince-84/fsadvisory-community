"use client";
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import UpcomingCard from '@/components/UpcomingCard';
import FadeIn from '@/components/animations/FadeIn';
import StatsSection from '@/components/StatsSection';
import AgentSection from '@/components/AgentSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import { MapPin, TreePine, Flag, Map, Anchor, Lock } from 'lucide-react';

const ALL_PROJECTS = [
  {
    id: 1,
    title: "The Cove II",
    type: "Apartment",
    price: "1.62M",
    location: "Creek Harbour",
    paymentPlan: "90/10 Payment Plan",
    handover: "Handover: Q2 2026",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 2,
    title: "Altus",
    type: "Apartment",
    price: "1.80M",
    location: "Creek Harbour",
    paymentPlan: "80/20 Payment Plan",
    handover: "Handover: Q4 2026",
    image: "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 3,
    title: "Creek Palace",
    type: "Apartment",
    price: "2.10M",
    location: "Creek Harbour",
    paymentPlan: "60/40 Payment Plan",
    handover: "Handover: Q1 2026",
    image: "https://images.unsplash.com/photo-1545324418-f1d3ac597347?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 4,
    title: "Savannah Townhouses",
    type: "Townhouse",
    price: "4.50M",
    location: "Creek Harbour",
    paymentPlan: "80/20 Payment Plan",
    handover: "Handover: Q3 2027",
    image: "https://images.unsplash.com/photo-1500382017468-9049fee74a62?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 5,
    title: "Island Villas",
    type: "Villa",
    price: "8.90M",
    location: "Creek Harbour",
    paymentPlan: "70/30 Payment Plan",
    handover: "Handover: Q4 2028",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 6,
    title: "Aeon",
    type: "Apartment",
    price: "2.90M",
    location: "Creek Harbour",
    paymentPlan: "80/20 Payment Plan",
    handover: "Handover: Q3 2027",
    image: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 7,
    title: "Skyline Townhouses",
    type: "Townhouse",
    price: "5.20M",
    location: "Creek Harbour",
    paymentPlan: "60/40 Payment Plan",
    handover: "Handover: Q2 2027",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000"
  },
  {
    id: 8,
    title: "Oria",
    type: "Apartment",
    price: "2.25M",
    location: "Creek Harbour",
    paymentPlan: "90/10 Payment Plan",
    handover: "Handover: Q1 2027",
    image: "https://images.unsplash.com/photo-1449156003053-930cce5b1fd3?auto=format&fit=crop&q=80&w=1000"
  }
];

const CATEGORIES = ["All", "Apartment", "Townhouse", "Villa"];

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects = activeTab === "All" 
    ? ALL_PROJECTS 
    : ALL_PROJECTS.filter(p => p.type === activeTab);

  return (
    <main className="min-h-screen bg-[#050608]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#BFA16A20,transparent_50%)]"></div>
        <div className="w-full px-[5%] relative z-10 text-center">
          <FadeIn direction="up">
            <p className="text-[#BFA16A] font-bold tracking-[0.2em] text-[10px] uppercase mb-4">Emaar Master Community</p>
            <h1 className="text-4xl md:text-6xl font-bold text-[#171717] mb-6 tracking-tight">
              Exclusive <span className="text-[#BFA16A]">Off-Plan</span> Projects
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto text-[14px] md:text-[16px] leading-relaxed">
              Explore the latest launches and investment opportunities in Dubai Creek Harbour. 
              From waterfront apartments to ultra-luxury villas.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="pb-12">
        <div className="w-full px-[5%]">
          <FadeIn direction="up" delay={0.1}>
            <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-6 py-2.5 rounded-full text-[12px] font-bold transition-all duration-300 border ${
                    activeTab === cat 
                      ? 'bg-[#BFA16A] text-black border-[#BFA16A] shadow-[0_0_20px_rgba(197,160,89,0.3)]' 
                      : 'bg-transparent text-gray-600 border-[#171717]/10 hover:border-[#BFA16A]/50 hover:text-[#171717]'
                  }`}
                >
                  {cat}s
                </button>
              ))}
            </div>
          </FadeIn>

          {/* Grid Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProjects.map((project, index) => (
              <FadeIn key={project.id} direction="up" delay={0.05 * (index % 4)}>
                <UpcomingCard property={project} />
              </FadeIn>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="pb-20 border-t border-[#171717]/5 pt-20">
        <div className="w-full px-[5%]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Left Column: Content */}
            <FadeIn direction="left" className="lg:col-span-7">
              <div className="space-y-10">
                <div className="space-y-4">
                  <p className="text-gray-600 text-[14px] md:text-[15px] leading-relaxed">
                    Discover your dream home with <span className="text-[#BFA16A] font-semibold">Dubai Creek Harbour Off Plan Projects</span>, a collection of exceptional residential developments by Emaar Properties. Designed to inspire modern living, Dubai Creek Harbour offers a serene waterfront community with world-class amenities, lush green landscapes, and flexible investment opportunities.
                  </p>
                </div>

                <div className="space-y-8">
                  <h2 className="text-3xl md:text-4xl font-bold text-[#171717] tracking-tight">Why Invest in Dubai Creek Harbour Off Plan Projects?</h2>
                  
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-[#BFA16A] font-bold text-[16px]">Diverse Housing Options</h3>
                      <p className="text-gray-600 text-[13px] leading-relaxed">
                        Choose from stunning <span className="text-[#171717] border-b border-[#BFA16A]/30">waterfront apartments</span>, exclusive penthouses, and podium townhouses. Each project is crafted to meet the highest standards of luxury and architectural excellence.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-[#BFA16A] font-bold text-[16px]">Prime Location</h3>
                      <p className="text-gray-600 text-[13px] leading-relaxed">
                        Located at the heart of Dubai's future, Creek Harbour provides seamless connectivity to Downtown Dubai and DXB Airport, while offering a peaceful escape with panoramic skyline views.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-[#BFA16A] font-bold text-[16px]">World-Class Amenities</h3>
                      <p className="text-gray-600 text-[13px] leading-relaxed">
                        Experience a lifestyle like no other, with the Central Park, the 700m beach, yacht club, and the upcoming Creek Tower, all integrated into this vibrant master community.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h2 className="text-xl md:text-2xl font-bold text-[#171717] tracking-tight">New Projects for Sale by Emaar Properties</h2>
                  <p className="text-gray-600 text-[13px] leading-relaxed">
                    Emaar Properties brings its unmatched expertise to the <span className="text-[#BFA16A] font-medium">Dubai Creek Harbour Community</span>, presenting new projects for sale that are ideal for families and investors alike. With flexible payment plans and a reputation for delivering excellence, investing here ensures long-term value and high rental yields.
                  </p>
                </div>

                <div className="space-y-4">
                  <h2 className="text-xl md:text-2xl font-bold text-[#171717] tracking-tight">Your Path to the Perfect Home</h2>
                  <p className="text-gray-600 text-[13px] leading-relaxed">
                    Embrace the opportunity to be part of a vibrant community with exclusive <span className="text-[#BFA16A] font-medium">Properties for Sale</span>. Contact Faraz Shafi today to learn more about the latest developments and secure your future in this extraordinary destination.
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Right Column: Portrait Image */}
            <FadeIn direction="right" className="lg:col-span-5 h-full">
              <div className="relative aspect-[3/4] w-full rounded-[15px] overflow-hidden border border-[#171717]/10 shadow-2xl group">
                <img 
                  src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1000" 
                  alt="Dubai Creek Harbour Lifestyle"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <p className="text-[#BFA16A] font-bold text-[10px] uppercase tracking-widest mb-1">Dubai Creek Harbour</p>
                  <p className="text-[#171717] font-bold text-[14px]">Iconic Waterfront Community</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <StatsSection />

      {/* Location Section */}
      <section className="py-12 bg-[#F8F6F2] overflow-hidden">
        <div className="w-full px-[5%]">
          <FadeIn direction="up">
            <div className="mb-12">
              <p className="text-[#BFA16A] font-semibold tracking-widest text-xs uppercase mb-2">Explore Creek Harbour</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#171717]">Find Your Ideal Location</h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <FadeIn direction="left" delay={0.1} className="lg:col-span-8">
              <div className="relative rounded-[10px] overflow-hidden border border-[#171717]/5 shadow-lg h-full min-h-[400px] md:min-h-[500px]">
                <img
                  src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1200"
                  alt="Map View"
                  className="absolute inset-0 w-full h-full object-cover z-0 opacity-80"
                />
                <div className="absolute inset-0 bg-black/20 z-0"></div>
                
                {/* Pins */}
                <div className="absolute top-[25%] left-[20%] z-10 flex flex-col md:flex-row items-center gap-2 group cursor-pointer hover:z-20">
                  <div className="bg-white/90 backdrop-blur-md px-3 py-2 rounded-[6px] border border-[#171717]/10 shadow-xl group-hover:border-[#BFA16A]/50 transition-all">
                    <p className="text-[11px] font-bold text-[#171717] whitespace-nowrap">Creek Beach</p>
                    <p className="text-[9px] text-gray-600">From AED 1.4M</p>
                  </div>
                  <div className="text-[#BFA16A] drop-shadow-md group-hover:-translate-y-1 transition-transform">
                    <MapPin size={28} fill="#BFA16A" className="text-black" />
                  </div>
                </div>
                
                <div className="absolute top-[30%] right-[30%] z-10 flex flex-col md:flex-row items-center gap-2 group cursor-pointer hover:z-20">
                  <div className="bg-white/90 backdrop-blur-md px-3 py-2 rounded-[6px] border border-[#171717]/10 shadow-xl group-hover:border-[#BFA16A]/50 transition-all">
                    <p className="text-[11px] font-bold text-[#171717] whitespace-nowrap">Harbour Views</p>
                    <p className="text-[9px] text-gray-600">From AED 1.2M</p>
                  </div>
                  <div className="text-[#BFA16A] drop-shadow-md group-hover:-translate-y-1 transition-transform">
                    <MapPin size={28} fill="#BFA16A" className="text-black" />
                  </div>
                </div>

                <div className="absolute bottom-[20%] left-[45%] z-10 flex flex-col md:flex-row-reverse items-center gap-2 group cursor-pointer hover:z-20">
                  <div className="bg-white/90 backdrop-blur-md px-3 py-2 rounded-[6px] border border-[#171717]/10 shadow-xl group-hover:border-[#BFA16A]/50 transition-all">
                    <p className="text-[11px] font-bold text-[#171717] whitespace-nowrap">Palace Residences</p>
                    <p className="text-[9px] text-gray-600">From AED 2.1M</p>
                  </div>
                  <div className="text-[#BFA16A] drop-shadow-md group-hover:-translate-y-1 transition-transform">
                    <MapPin size={28} fill="#BFA16A" className="text-black" />
                  </div>
                </div>

                <div className="absolute bottom-[35%] right-[10%] z-10 flex flex-col md:flex-row-reverse items-center gap-2 group cursor-pointer hover:z-20">
                  <div className="bg-white/90 backdrop-blur-md px-3 py-2 rounded-[6px] border border-[#171717]/10 shadow-xl group-hover:border-[#BFA16A]/50 transition-all">
                    <p className="text-[11px] font-bold text-[#171717] whitespace-nowrap">Address Harbour Point</p>
                    <p className="text-[9px] text-gray-600">From AED 2.6M</p>
                  </div>
                  <div className="text-[#BFA16A] drop-shadow-md group-hover:-translate-y-1 transition-transform">
                    <MapPin size={28} fill="#BFA16A" className="text-black" />
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.3} className="lg:col-span-4">
              <div className="bg-white p-8 rounded-[10px] border border-[#171717]/5 flex flex-col justify-center shadow-lg h-full">
                <h3 className="text-xl md:text-2xl font-bold text-[#171717] leading-snug mb-4">
                  Live, Invest & Thrive in<br />Dubai's Future Landmark
                </h3>
                <p className="text-[12px] text-gray-600 leading-relaxed mb-8 font-medium">
                  A master-planned waterfront community by Emaar, offering the perfect blend of luxury living and investment potential.
                </p>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="text-[#BFA16A] shrink-0 border border-[#BFA16A]/30 p-2.5 rounded-[8px]">
                      <TreePine size={20} strokeWidth={1.5} />
                    </div>
                    <span className="text-[12px] text-gray-700 font-medium">7M+ Sqft of Parks & Open Spaces</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-[#BFA16A] shrink-0 border border-[#BFA16A]/30 p-2.5 rounded-[8px]">
                      <Flag size={20} strokeWidth={1.5} />
                    </div>
                    <span className="text-[12px] text-gray-700 font-medium">18-Hole Championship Golf Course Nearby</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-[#BFA16A] shrink-0 border border-[#BFA16A]/30 p-2.5 rounded-[8px]">
                      <Map size={20} strokeWidth={1.5} />
                    </div>
                    <span className="text-[12px] text-gray-700 font-medium">Minutes from Downtown Dubai</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-[#BFA16A] shrink-0 border border-[#BFA16A]/30 p-2.5 rounded-[8px]">
                      <Anchor size={20} strokeWidth={1.5} />
                    </div>
                    <span className="text-[12px] text-gray-700 font-medium">Direct Access to Creek Marina</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <AgentSection />

      {/* Newsletter Section */}
      <section className="py-12 bg-[#F8F6F2]">
        <div className="w-full px-[5%]">
          <div className="relative rounded-[10px] p-[1px] overflow-hidden shadow-2xl">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[500%] bg-[conic-gradient(from_0deg,transparent_0_300deg,rgba(255,255,255,0.8)_360deg)] animate-[spin_4s_linear_infinite] z-0"></div>
            <div className="relative bg-white p-8 lg:p-12 rounded-[9px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center z-10">
              <div className="lg:col-span-3 flex justify-center lg:justify-start">
                <div className="relative w-40 h-56 shrink-0 shadow-2xl transform rotate-12 hover:rotate-0 transition-transform duration-500 rounded-r-md rounded-l-sm overflow-hidden border-l-[12px] border-[#111]">
                  <img src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" alt="Guide Book" />
                  <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center p-4 border border-[#171717]/10">
                    <p className="text-[14px] font-bold text-[#BFA16A] uppercase tracking-widest leading-snug drop-shadow-lg">Dubai<br/>Creek Harbour<br/>Investment<br/>Guide</p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-4">
                <p className="text-[#BFA16A] font-bold text-[10px] uppercase tracking-widest mb-2">Free Investment Guide</p>
                <h3 className="text-2xl lg:text-3xl font-bold text-[#171717] mb-4 leading-tight">Get Your Free Dubai Creek Harbour Investment Guide</h3>
                <p className="text-[13px] text-gray-600 font-medium leading-relaxed">Expert insights, price trends, best projects and everything you need to invest smart.</p>
              </div>
              <div className="lg:col-span-5 w-full">
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Full Name" className="bg-[#f5f5f5] border border-transparent rounded-[4px] px-4 py-3.5 text-[13px] text-black focus:border-[#BFA16A] outline-none placeholder:text-gray-500 font-medium" />
                    <input type="text" placeholder="WhatsApp Number" className="bg-[#f5f5f5] border border-transparent rounded-[4px] px-4 py-3.5 text-[13px] text-black focus:border-[#BFA16A] outline-none placeholder:text-gray-500 font-medium" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <select className="w-full bg-[#f5f5f5] border border-transparent rounded-[4px] px-4 py-3.5 text-[13px] text-gray-500 focus:border-[#BFA16A] outline-none font-medium">
                      <option value="">Budget Range</option>
                      <option value="1">AED 1M - 2M</option>
                      <option value="2">AED 2M - 5M</option>
                    </select>
                    <button className="w-full bg-gradient-to-r from-[#A88B5A] to-[#BFA16A] hover:from-[#BFA16A] hover:to-[#d5b069] text-[#171717] font-bold py-3.5 rounded-[4px] text-[13px] transition-all shadow-md">
                      Download Now
                    </button>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <Lock size={12} className="text-[#BFA16A]" />
                    <p className="text-[11px] text-gray-600 font-medium">We respect your privacy. No spam, ever.</p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TestimonialsSection />

      <Footer />
    </main>
  );
}
