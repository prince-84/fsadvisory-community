import { headers } from 'next/headers';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PropertyCard from '@/components/PropertyCard';
import StatsSection from '@/components/StatsSection';
import AgentSection from '@/components/AgentSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import PropertySlider from '@/components/PropertySlider';
import { ArrowRight, MapPin, TreePine, Flag, Map, Anchor, Lock, Mail, Phone, MessageCircle } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';
import Footer from '@/components/Footer';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Home() {
  const headersList = await headers();
  const domainName = headersList.get('host') || 'localhost';
  const cleanDomainName = domainName.split(':')[0];

  let featuredProjects: any[] = [];
  let upcomingProjects: any[] = [];
  let homePage: any = null;

  try {
    const query = cleanDomainName !== 'localhost' ? `?domain_name=${cleanDomainName}` : '';
    const res = await fetch(`http://localhost:8002/api/cms/pages${query}`, { cache: 'no-store' });
    if (res.ok) {
      const pages = await res.json();
      homePage = pages.find((p: any) => 
        (p.slug === 'home' || p.slug === 'home-page') && 
        (cleanDomainName === 'localhost' || p.domain?.domain_name === cleanDomainName)
      ) || pages.find((p: any) => p.slug === 'home' || p.slug === 'home-page');

      if (homePage?.meta_data?.featured_projects?.length) {
        const projects = [];
        for (const id of homePage.meta_data.featured_projects) {
          try {
            const r = await fetch(`http://localhost:8002/api/cms/projects/${id}`, { cache: 'no-store' });
            if (r.ok) projects.push(await r.json());
          } catch (err) {
            console.error(`Failed to fetch project ${id}`, err);
          }
        }
        
        const validProjects = projects.filter(Boolean).map(p => {
          let bedroomsStr = "";
          let areaStr = "";
          let typesStr = "";
          if (Array.isArray(p.bedrooms)) {
            const sizes = p.bedrooms.map((b: any) => b.size).filter(Boolean);
            
            let hasStudio = false;
            let nums: number[] = [];
            let others: string[] = [];
            
            sizes.forEach((s: string) => {
              const str = s.trim();
              if (str.toLowerCase() === 'studio') {
                hasStudio = true;
              } else {
                const match = str.match(/^(\d+)/);
                if (match) {
                  nums.push(parseInt(match[1]));
                } else {
                  others.push(str);
                }
              }
            });
            
            nums = Array.from(new Set(nums)).sort((a, b) => a - b);
            let formattedNums = "";
            if (nums.length > 0) {
              const isSeq = nums.length > 1 && nums.every((n, i) => i === 0 || n === nums[i-1] + 1);
              if (isSeq) {
                formattedNums = `${nums[0]} - ${nums[nums.length-1]} Beds`;
              } else {
                if (nums.length > 1) {
                  const lastNum = nums.pop();
                  formattedNums = nums.join(', ') + ' & ' + lastNum + ' Beds';
                } else {
                  formattedNums = nums[0] + ' Bed';
                }
              }
            }
            
            const result = [];
            if (hasStudio) result.push("Studio");
            if (formattedNums) result.push(formattedNums);
            if (others.length > 0) result.push(...others);
            
            bedroomsStr = result.join(', ');

            const areas = p.bedrooms.map((b: any) => parseInt(b.area)).filter((v: number) => !isNaN(v));
            if (areas.length > 0) {
              areaStr = Math.min(...areas).toString();
            }

            const prices = p.bedrooms.map((b: any) => parseFloat(b.price)).filter((v: number) => !isNaN(v));
            if (prices.length > 0) {
              const minPrice = Math.min(...prices);
              if (minPrice > 0 && (!p.starting_price || minPrice < p.starting_price)) {
                p.starting_price = minPrice;
              }
            }

            const typesSet = new Set(p.bedrooms.map((b: any) => b.type).filter(Boolean));
            typesStr = Array.from(typesSet).join(', ');
          } else if (typeof p.bedrooms === 'string') {
            bedroomsStr = p.bedrooms;
          }

          return {
            id: p.id,
            title: p.title,
            type: p.property_type || "Project",
            propertyTypes: typesStr,
            price: p.starting_price ? `${(p.starting_price / 1000000).toFixed(2)}M` : "On Request",
            bedrooms: bedroomsStr,
            area: areaStr,
            roi: p.attribute_tags && p.attribute_tags[0] ? p.attribute_tags[0] : "",
            tag: p.status || "Featured",
            community: p.community?.name || "Dubai Creek Harbour",
            developer: p.developer?.name || "Emaar",
            image: p.cover_image ? (p.cover_image.startsWith('http') ? p.cover_image : `http://localhost:8002${p.cover_image}`) : "https://images.unsplash.com/photo-1545324418-f1d3ac597347?auto=format&fit=crop&q=80&w=1000"
          };
        });

        if (validProjects.length > 0) {
          featuredProjects = validProjects;
        }
      }

      if (homePage?.meta_data?.offplan_projects?.length) {
        const projects = [];
        for (const id of homePage.meta_data.offplan_projects) {
          try {
            const r = await fetch(`http://localhost:8002/api/cms/projects/${id}`, { cache: 'no-store' });
            if (r.ok) projects.push(await r.json());
          } catch (err) {
            console.error(`Failed to fetch project ${id}`, err);
          }
        }
        
        const validProjects = projects.filter(Boolean).map(p => {
          let bedroomsStr = "";
          let areaStr = "";
          let typesStr = "";
          if (Array.isArray(p.bedrooms)) {
            const sizes = p.bedrooms.map((b: any) => b.size).filter(Boolean);
            
            let hasStudio = false;
            let nums: number[] = [];
            let others: string[] = [];
            
            sizes.forEach((s: string) => {
              const str = s.trim();
              if (str.toLowerCase() === 'studio') {
                hasStudio = true;
              } else {
                const match = str.match(/^(\d+)/);
                if (match) {
                  nums.push(parseInt(match[1]));
                } else {
                  others.push(str);
                }
              }
            });
            
            nums = Array.from(new Set(nums)).sort((a, b) => a - b);
            let formattedNums = "";
            if (nums.length > 0) {
              const isSeq = nums.length > 1 && nums.every((n, i) => i === 0 || n === nums[i-1] + 1);
              if (isSeq) {
                formattedNums = `${nums[0]} - ${nums[nums.length-1]} Beds`;
              } else {
                if (nums.length > 1) {
                  const lastNum = nums.pop();
                  formattedNums = nums.join(', ') + ' & ' + lastNum + ' Beds';
                } else {
                  formattedNums = nums[0] + ' Bed';
                }
              }
            }
            
            const result = [];
            if (hasStudio) result.push("Studio");
            if (formattedNums) result.push(formattedNums);
            if (others.length > 0) result.push(...others);
            
            bedroomsStr = result.join(', ');

            const areas = p.bedrooms.map((b: any) => parseInt(b.area)).filter((v: number) => !isNaN(v));
            if (areas.length > 0) {
              areaStr = Math.min(...areas).toString();
            }

            const prices = p.bedrooms.map((b: any) => parseFloat(b.price)).filter((v: number) => !isNaN(v));
            if (prices.length > 0) {
              const minPrice = Math.min(...prices);
              if (minPrice > 0 && (!p.starting_price || minPrice < p.starting_price)) {
                p.starting_price = minPrice;
              }
            }

            const typesSet = new Set(p.bedrooms.map((b: any) => b.type).filter(Boolean));
            typesStr = Array.from(typesSet).join(', ');
          } else if (typeof p.bedrooms === 'string') {
            bedroomsStr = p.bedrooms;
          }

          return {
            id: p.id,
            title: p.title,
            type: p.property_type || "Project",
            propertyTypes: typesStr,
            location: p.community?.name || "Creek Harbour",
            price: p.starting_price ? `${(p.starting_price / 1000000).toFixed(2)}M` : "On Request",
            bedrooms: bedroomsStr,
            area: areaStr,
            paymentPlan: p.attribute_tags && p.attribute_tags[0] ? p.attribute_tags[0] : "",
            handover: p.status || "Upcoming",
            community: p.community?.name || "Dubai Creek Harbour",
            developer: p.developer?.name || "Emaar",
            image: p.cover_image ? (p.cover_image.startsWith('http') ? p.cover_image : `http://localhost:8002${p.cover_image}`) : "https://images.unsplash.com/photo-1545324418-f1d3ac597347?auto=format&fit=crop&q=80&w=1000"
          };
        });

        if (validProjects.length > 0) {
          upcomingProjects = validProjects;
        }
      }
    }
  } catch (error) {
    console.error("Failed to fetch featured projects", error);
  }

  console.log("FEATURED:", featuredProjects.map(p => p.id));
  console.log("OFFPLAN:", upcomingProjects.map(p => p.id));

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero heroData={homePage?.meta_data} />

      {/* Featured Properties Section */}
      {featuredProjects.length > 0 && (
        <section className="py-12 overflow-hidden">
          <div className="w-full px-[5%]">
            <FadeIn direction="up">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                <div>
                  {homePage?.meta_data?.featured_tagline && (
                    <p className="text-[#BFA16A] font-semibold tracking-widest text-xs uppercase mb-2">{homePage.meta_data.featured_tagline}</p>
                  )}
                  {homePage?.meta_data?.featured_heading && (
                    <h2 className="text-3xl md:text-4xl font-bold">{homePage.meta_data.featured_heading}</h2>
                  )}
                </div>
                {homePage?.meta_data?.featured_link_text && (
                  <a href={homePage?.meta_data?.featured_link_url || "/listings"} className="text-sm font-bold text-[#171717]/50 hover:text-[#BFA16A] transition-all flex items-center gap-2  tracking-widest">
                    {homePage.meta_data.featured_link_text} <ArrowRight size={16} />
                  </a>
                )}
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.2}>
              <div className="-mx-4 md:mx-0">
                <PropertySlider properties={featuredProjects} />
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* Off-Plan Projects Section */}
      {upcomingProjects.length > 0 && (
        <section className="py-12 bg-black/5 overflow-hidden">
          <div className="w-full px-[5%]">
            <FadeIn direction="up">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                <div>
                  {homePage?.meta_data?.offplan_tagline && (
                    <p className="text-[#BFA16A] font-semibold tracking-widest text-xs uppercase mb-2">{homePage.meta_data.offplan_tagline}</p>
                  )}
                  {homePage?.meta_data?.offplan_heading && (
                    <h2 className="text-3xl md:text-4xl font-bold">{homePage.meta_data.offplan_heading}</h2>
                  )}
                </div>
                {homePage?.meta_data?.offplan_link_text && (
                  <a href={homePage?.meta_data?.offplan_link_url || "/off-plan"} className="text-sm font-bold text-[#171717]/50 hover:text-[#BFA16A] transition-all flex items-center gap-2  tracking-widest">
                    {homePage.meta_data.offplan_link_text} <ArrowRight size={16} />
                  </a>
                )}
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.2}>
              <div className="-mx-4 md:mx-0">
                <PropertySlider properties={upcomingProjects} cardType="upcoming" />
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {homePage?.meta_data?.stats_heading && (
        <StatsSection data={homePage?.meta_data} />
      )}

      {/* Location Section */}
      {(homePage?.meta_data?.location_heading || homePage?.meta_data?.location_image) && (
        <section className="py-12 bg-[#F8F6F2] overflow-hidden">
          <div className="w-full px-[5%]">
            {/* Section Heading */}
            <FadeIn direction="up">
              <div className="mb-12">
                {homePage.meta_data.location_tagline && (
                  <p className="text-[#BFA16A] font-semibold tracking-widest text-xs uppercase mb-2">{homePage.meta_data.location_tagline}</p>
                )}
                {homePage.meta_data.location_heading && (
                  <h2 className="text-3xl md:text-4xl font-bold">{homePage.meta_data.location_heading}</h2>
                )}
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Map Column */}
              <FadeIn direction="left" delay={0.1} className="lg:col-span-8">
                <div className="relative rounded-[10px] overflow-hidden border border-[#171717]/5 shadow-lg h-full min-h-[400px] md:min-h-[500px]">
                <img
                  src={homePage.meta_data.location_image ? `http://localhost:8002${homePage.meta_data.location_image}` : "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1200"}
                  alt="Map View"
                  className="absolute inset-0 w-full h-full object-cover z-0 opacity-80"
                />
                <div className="absolute inset-0 bg-black/20 z-0"></div>
                
                {/* Pins */}
                {(homePage.meta_data.location_pins || []).map((pin: any, index: number) => (
                  <div key={index} style={{ top: `${pin.top}%`, left: `${pin.left}%` }} className={`absolute z-10 flex ${pin.align === 'right' ? 'flex-col md:flex-row-reverse' : 'flex-col md:flex-row'} items-center gap-2 group cursor-pointer hover:z-20`}>
                    <div className="bg-white/90 backdrop-blur-md px-3 py-2 rounded-[6px] border border-[#171717]/10 shadow-xl group-hover:border-[#BFA16A]/50 transition-all">
                      <p className="text-[11px] font-bold text-[#171717] whitespace-nowrap">{pin.title}</p>
                      <p className="text-[9px] text-gray-600">{pin.price}</p>
                    </div>
                    <div className="text-[#BFA16A] drop-shadow-md group-hover:-translate-y-1 transition-transform">
                      <MapPin size={28} fill="#BFA16A" className="text-black" />
                    </div>
                  </div>
                ))}
              </div>
              </FadeIn>

              {/* Info Card Column */}
              <FadeIn direction="right" delay={0.3} className="lg:col-span-4">
                <div className="bg-white p-8 rounded-[10px] border border-[#171717]/5 flex flex-col justify-center shadow-lg h-full">
                {homePage.meta_data.location_info_title && (
                  <h3 className="text-xl md:text-2xl font-bold text-[#171717] leading-snug mb-4" dangerouslySetInnerHTML={{ __html: homePage.meta_data.location_info_title.replace(/\n/g, '<br />') }}></h3>
                )}
                {homePage.meta_data.location_info_desc && (
                  <p className="text-[12px] text-gray-600 leading-relaxed mb-8 font-medium whitespace-pre-wrap">
                    {homePage.meta_data.location_info_desc}
                  </p>
                )}

                <div className="space-y-6">
                  {(homePage.meta_data.location_bullets || []).map((bullet: any, index: number) => {
                    const icons = [TreePine, Flag, Map, Anchor];
                    const Icon = icons[index % icons.length];
                    return (
                      <div key={index} className="flex items-center gap-4">
                        <div className="text-[#BFA16A] shrink-0 border border-[#BFA16A]/30 p-2.5 rounded-[8px]">
                          <Icon size={20} strokeWidth={1.5} />
                        </div>
                        <span className="text-[12px] text-gray-700 font-medium">{bullet.text}</span>
                      </div>
                    );
                  })}
                </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
      )}

      {homePage?.meta_data?.agent_name && (
        <AgentSection data={homePage?.meta_data} />
      )}

      {/* Newsletter / Guide Section */}
      <section className="py-12 bg-[#F8F6F2]">
        <div className="w-full px-[5%]">
          {/* Animated Border Wrapper */}
          <div className="relative rounded-[10px] p-[1px] overflow-hidden shadow-2xl">
            {/* Spinning Gradient Layer */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[500%] bg-[conic-gradient(from_0deg,transparent_0_300deg,rgba(255,255,255,0.8)_360deg)] animate-[spin_4s_linear_infinite] z-0"></div>
            
            {/* Inner Content Card */}
            <div className="relative bg-white p-8 lg:p-12 rounded-[9px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center z-10">

              {/* Column 1: Book Mockup */}
              <div className="lg:col-span-3 flex justify-center lg:justify-start">
              <div className="relative w-40 h-56 shrink-0 shadow-2xl transform rotate-12 hover:rotate-0 transition-transform duration-500 rounded-r-md rounded-l-sm overflow-hidden border-l-[12px] border-[#111]">
                <img src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" alt="Guide Book" />
                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center p-4 border border-[#171717]/10">
                  <p className="text-[14px] font-bold text-[#BFA16A] uppercase tracking-widest leading-snug drop-shadow-lg">Dubai<br/>Creek Harbour<br/>Investment<br/>Guide</p>
                </div>
              </div>
            </div>

            {/* Column 2: Text Content */}
            <div className="lg:col-span-4">
              <p className="text-[#BFA16A] font-bold text-[10px] uppercase tracking-widest mb-2">Free Investment Guide</p>
              <h3 className="text-2xl lg:text-3xl font-bold text-[#171717] mb-4 leading-tight">Get Your Free Dubai Creek Harbour Investment Guide</h3>
              <p className="text-[13px] text-gray-600 font-medium leading-relaxed">Expert insights, price trends, best projects and everything you need to invest smart.</p>
            </div>

            {/* Column 3: Form */}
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

      {homePage?.meta_data?.testimonials_heading && (
        <TestimonialsSection data={homePage?.meta_data} />
      )}

      <Footer />
    </main>
  );
}
