"use client";
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FadeIn from '@/components/animations/FadeIn';
import { 
  MapPin, 
  Calendar, 
  Building2, 
  Layers, 
  Info, 
  CheckCircle2, 
  ArrowRight, 
  Download,
  MessageCircle,
  Phone,
  Waves,
  Trees,
  Dumbbell,
  ParkingCircle,
  Store,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Plane,
  HeartPulse,
  UtensilsCrossed,
  ShieldCheck,
  ShoppingBag
} from 'lucide-react';

const MortgageCalculator = ({ initialPrice }: { initialPrice: number }) => {
  const [price, setPrice] = useState(initialPrice);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [years, setYears] = useState(25);
  const [interest, setInterest] = useState(4.5);

  const loanAmount = price * (1 - downPaymentPct / 100);
  const monthlyInterest = interest / 100 / 12;
  const numberOfMonths = years * 12;
  
  const monthlyPayment = monthlyInterest > 0 
    ? (loanAmount * monthlyInterest * Math.pow(1 + monthlyInterest, numberOfMonths)) / (Math.pow(1 + monthlyInterest, numberOfMonths) - 1)
    : loanAmount / numberOfMonths;

  return (
    <div className="bg-white p-8 rounded-[20px] border border-[#171717]/5 shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-7 space-y-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-gray-600 text-[13px] font-bold uppercase tracking-widest">Property Price</label>
              <span className="text-[#171717] font-bold text-[16px]">AED {price.toLocaleString()}</span>
            </div>
            <input 
              type="range" min="500000" max="10000000" step="50000" value={price} 
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full accent-[#BFA16A]" 
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-gray-600 text-[13px] font-bold uppercase tracking-widest">Down Payment ({downPaymentPct}%)</label>
              <span className="text-[#171717] font-bold text-[16px]">AED {(price * (downPaymentPct / 100)).toLocaleString()}</span>
            </div>
            <input 
              type="range" min="10" max="80" step="5" value={downPaymentPct} 
              onChange={(e) => setDownPaymentPct(Number(e.target.value))}
              className="w-full accent-[#BFA16A]" 
            />
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-gray-600 text-[13px] font-bold uppercase tracking-widest">Years ({years})</label>
              </div>
              <input 
                type="range" min="1" max="25" step="1" value={years} 
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full accent-[#BFA16A]" 
              />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="text-gray-600 text-[13px] font-bold uppercase tracking-widest">Interest Rate ({interest}%)</label>
              </div>
              <input 
                type="range" min="1" max="10" step="0.1" value={interest} 
                onChange={(e) => setInterest(Number(e.target.value))}
                className="w-full accent-[#BFA16A]" 
              />
            </div>
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col justify-center items-center p-8 bg-[#171717]/5 rounded-[15px] border border-[#BFA16A]/20 text-center">
          <p className="text-gray-600 text-[12px] font-bold uppercase tracking-widest mb-2">Estimated Monthly Payment</p>
          <div className="text-4xl md:text-5xl font-bold text-[#BFA16A] mb-6">
            AED {Math.round(monthlyPayment).toLocaleString()}
          </div>
          <p className="text-[11px] text-gray-500 leading-relaxed mb-8">
            *This is an estimated monthly payment based on a fixed interest rate. Actual rates may vary.
          </p>
          <button className="w-full bg-[#BFA16A] hover:bg-[#171717] text-black font-bold py-4 rounded-full transition-all uppercase tracking-widest text-[12px] shadow-lg">
            Get Pre-Approval
          </button>
        </div>
      </div>
    </div>
  );
};

// Mock data for a project
const PROJECT_DETAILS = {
  title: "The Cove II",
  developer: "Emaar Properties",
  location: "Creek Island, Dubai Creek Harbour",
  price: "Starting from AED 1.62M",
  status: "Under Construction",
  handover: "Q2 2026",
  paymentPlan: "90/10",
  description: "Experience the next chapter of waterfront living at The Cove II. Nestled in the heart of Creek Island, this development offers a seamless blend of luxury, nature, and urban convenience. With panoramic views of the Dubai skyline and the tranquil waters of the canal, The Cove II is designed for those who seek an elevated lifestyle.",
  heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000",
  gallery: [
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1545324418-f1d3ac597347?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&q=80&w=1000",
    "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=1000"
  ],
  units: [
    { type: "1 Bedroom Apartment", size: "750 - 850 Sq.Ft.", price: "From AED 1.62M" },
    { type: "2 Bedroom Apartment", size: "1,150 - 1,350 Sq.Ft.", price: "From AED 2.45M" },
    { type: "3 Bedroom Apartment", size: "1,650 - 1,850 Sq.Ft.", price: "From AED 3.80M" },
    { type: "4 Bedroom Penthouse", size: "3,200+ Sq.Ft.", price: "On Request" }
  ],
  amenities: [
    { icon: UtensilsCrossed, name: "Dining Outlets", desc: "Where good food meets good company." },
    { icon: Dumbbell, name: "Gymnasium", desc: "Stay fit and healthy with modern equipment." },
    { icon: HeartPulse, name: "Health Care", desc: "State-of-the-art medical facilities nearby." },
    { icon: Store, name: "Retail Outlets", desc: "Everything you need is just a step away." },
    { icon: CheckCircle2, name: "Kids Play Area", desc: "Safe and fun environment for children." },
    { icon: ParkingCircle, name: "Parking Facility", desc: "Ample parking space for residents." },
    { icon: ShoppingBag, name: "Supermarket", desc: "Daily essentials at your doorstep." },
    { icon: ShieldCheck, name: "24/7 Security", desc: "Your safety is our top priority." }
  ],
  paymentPlanDetails: [
    { stage: "20%", label: "Down Payment", date: "On Booking Date" },
    { stage: "30%", label: "During Construction", date: "1st to 4th Installments" },
    { stage: "10%", label: "On Handover", date: "100% Completion" },
    { stage: "40%", label: "Post Handover", date: "Within 2 Years" }
  ],
  locationPoints: [
    { name: "Dubai Int. Airport", time: "15 Mins" },
    { name: "Downtown Dubai", time: "10 Mins" },
    { name: "Dubai Marina", time: "25 Mins" },
    { name: "Ras Al Khor Sanctuary", time: "05 Mins" }
  ],
  faqs: [
    { question: "Is The Cove II Freehold or Leasehold?", answer: "The Cove II is a 100% Freehold development, meaning both UAE nationals and international investors can have full ownership of the property." },
    { question: "What are the housing options in The Cove II?", answer: "The project offers a variety of luxury residential options including 1, 2, and 3-bedroom apartments, as well as exclusive 4-bedroom penthouses and townhouses." },
    { question: "Is The Cove II a good investment?", answer: "Yes, Dubai Creek Harbour is one of the highest-performing areas in Dubai with strong capital appreciation and rental yields exceeding 6-7% on average." }
  ]
};

export default function ProjectDetail() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const project = PROJECT_DETAILS;

  const openModal = (index: number) => {
    setCurrentImageIndex(index);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <main className="min-h-screen bg-[#050608]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[80vh] md:h-screen w-full overflow-hidden">
        <img 
          src={project.heroImage} 
          alt={project.title} 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/5"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black/60"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <FadeIn direction="up">
            <h1 className="text-4xl md:text-7xl font-bold text-[#171717] tracking-tight mb-4 drop-shadow-2xl">
              {project.title}
            </h1>
            <p className="text-[#BFA16A] text-xl md:text-2xl font-medium tracking-widest uppercase border-y border-[#BFA16A]/30 py-4 px-8 inline-block">
              {project.developer} - Dubai
            </p>
          </FadeIn>
          
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
            <button className="bg-[#BFA16A] hover:bg-[#171717] text-black font-bold px-10 py-4 rounded-full transition-all uppercase tracking-widest text-[12px] shadow-xl">
              Contact Our Expert
            </button>
          </div>
        </div>
      </section>

      <div className="w-full px-[5%] py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-9 space-y-12">
            
            {/* Breadcrumbs Row */}
            <div className="flex items-center justify-between gap-6">
              <nav className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest text-gray-500">
                <a href="/" className="hover:text-[#BFA16A] transition-colors flex items-center gap-1">
                  <Building2 size={12} /> Home
                </a>
                <span>/</span>
                <span className="hover:text-[#171717] transition-colors cursor-pointer">{project.location.split(',').pop()?.trim()}</span>
                <span>/</span>
                <span className="hover:text-[#171717] transition-colors cursor-pointer">{project.developer}</span>
                <span>/</span>
                <span className="text-[#BFA16A]">{project.title}</span>
              </nav>
            </div>

            {/* Project Summary Section */}
            <FadeIn direction="up">
              <div id="overview" className="bg-white rounded-[20px] border border-[#171717]/5 p-8 md:p-10 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#BFA16A] to-transparent"></div>
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-10">
                  <div className="space-y-3">
                    <h2 className="text-3xl font-bold text-[#171717] tracking-tight">{project.title} Summary</h2>
                    <div className="flex flex-wrap items-center gap-4 text-gray-600 text-[13px]">
                      <span className="font-bold text-[#171717]/80">By {project.developer}</span>
                      <span className="text-[#171717]/20">|</span>
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className="text-[#BFA16A]" />
                        <span className="font-medium">{project.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#171717]/5 border border-[#BFA16A]/30 rounded-[15px] p-5 flex items-center justify-between gap-8 min-w-[280px]">
                    <div>
                      <p className="text-[#BFA16A] text-[10px] font-bold uppercase tracking-widest mb-1">Starting From</p>
                      <p className="text-2xl font-bold text-[#171717] whitespace-nowrap">{project.price.replace('Starting from ', '')}</p>
                    </div>
                    <div className="w-10 h-10 bg-[#BFA16A] rounded-full flex items-center justify-center text-black shrink-0">
                      <Info size={18} />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-12 gap-y-8">
                  <div className="flex flex-col border-b border-[#171717]/5 pb-4">
                    <span className="text-gray-500 text-[11px] uppercase tracking-wider font-bold mb-1">Property Type</span>
                    <span className="text-[#171717] font-bold text-[15px]">Apartment</span>
                  </div>
                  <div className="flex flex-col border-b border-[#171717]/5 pb-4">
                    <span className="text-gray-500 text-[11px] uppercase tracking-wider font-bold mb-1">Unit Type</span>
                    <span className="text-[#171717] font-bold text-[15px]">1, 2 & 3 BR</span>
                  </div>
                  <div className="flex flex-col border-b border-[#171717]/5 pb-4">
                    <span className="text-gray-500 text-[11px] uppercase tracking-wider font-bold mb-1">Size Range</span>
                    <span className="text-[#171717] font-bold text-[15px]">750 - 3200 Sq.Ft.</span>
                  </div>
                  <div className="flex flex-col border-b border-[#171717]/5 pb-4">
                    <span className="text-gray-500 text-[11px] uppercase tracking-wider font-bold mb-1">Down Payment</span>
                    <span className="text-[#171717] font-bold text-[15px]">20%</span>
                  </div>
                  <div className="flex flex-col border-b border-[#171717]/5 pb-4">
                    <span className="text-gray-500 text-[11px] uppercase tracking-wider font-bold mb-1">Payment Plan</span>
                    <span className="text-[#171717] font-bold text-[15px]">{project.paymentPlan}</span>
                  </div>
                  <div className="flex flex-col border-b border-[#171717]/5 pb-4">
                    <span className="text-gray-500 text-[11px] uppercase tracking-wider font-bold mb-1">Handover</span>
                    <span className="text-[#171717] font-bold text-[15px]">{project.handover}</span>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Overview Section Card */}
            <FadeIn direction="up">
              <div id="overview" className="bg-white rounded-[20px] border border-[#171717]/5 p-8 md:p-10 shadow-2xl space-y-6">
                <h2 className="text-3xl font-bold text-[#171717] tracking-tight">Overview</h2>
                <p className="text-gray-600 leading-relaxed text-[15px]">
                  {project.description}
                </p>
              </div>
            </FadeIn>

            {/* Amenities Section Card */}
            <FadeIn direction="up">
              <div id="amenities" className="bg-white rounded-[20px] border border-[#171717]/5 p-8 md:p-10 shadow-2xl space-y-10">
                <div className="flex items-center justify-between">
                  <h2 className="text-3xl font-bold text-[#171717] tracking-tight">Amenities & Facilities</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {project.amenities.map((item, i) => (
                    <div key={i} className="p-6 bg-[#171717]/[0.03] rounded-[15px] border border-[#171717]/5 hover:border-[#BFA16A]/30 transition-all group">
                      <div className="w-12 h-12 bg-[#BFA16A]/10 rounded-full flex items-center justify-center text-[#BFA16A] mb-4 group-hover:bg-[#BFA16A] group-hover:text-black transition-all">
                        <item.icon size={24} strokeWidth={1.5} />
                      </div>
                      <h3 className="text-[#171717] font-bold text-[14px] mb-2">{item.name}</h3>
                      <p className="text-gray-500 text-[11px] leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Payment Plan Section Card */}
            <FadeIn direction="up">
              <div id="payment-plan" className="bg-white rounded-[20px] border border-[#171717]/5 p-8 md:p-10 shadow-2xl space-y-10">
                <div className="flex items-center justify-between border-b border-[#171717]/10 pb-4">
                  <h2 className="text-3xl font-bold text-[#171717] tracking-tight">Payment Plan</h2>
                  <button className="flex items-center gap-3 bg-[#BFA16A] hover:bg-[#171717] text-black font-bold py-2 px-6 rounded-full transition-all group shadow-lg">
                    <div className="text-left leading-tight">
                      <p className="text-[8px] uppercase tracking-tighter opacity-70">Download</p>
                      <p className="text-[11px] uppercase tracking-widest">Payment Plan</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center">
                      <Download size={16} />
                    </div>
                  </button>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {project.paymentPlanDetails.map((plan, i) => (
                    <div key={i} className="p-8 bg-[#171717]/[0.03] rounded-[15px] border border-[#171717]/5 text-center relative overflow-hidden group">
                      <div className="absolute top-0 left-0 w-full h-1 bg-[#BFA16A] scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                      <p className="text-4xl font-bold text-[#BFA16A] mb-4">{plan.stage}</p>
                      <h4 className="text-[#171717] font-bold text-[13px] mb-1 uppercase tracking-wider">{plan.label}</h4>
                      <p className="text-gray-500 text-[10px] font-medium">{plan.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Location Map Section Card */}
            <FadeIn direction="up">
              <div id="location" className="bg-white rounded-[20px] border border-[#171717]/5 p-8 md:p-10 shadow-2xl space-y-10">
                <h2 className="text-3xl font-bold text-[#171717] tracking-tight">Location Map</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                  <div className="relative rounded-[20px] overflow-hidden border border-[#171717]/10 aspect-square md:aspect-auto md:h-[400px]">
                    <img 
                      src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1200" 
                      className="w-full h-full object-cover grayscale opacity-50" 
                      alt="Map" 
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative">
                        <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-[#BFA16A] text-black text-[10px] font-bold px-3 py-1 rounded whitespace-nowrap">The Cove II</div>
                        <MapPin size={40} className="text-[#BFA16A] fill-black" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    {project.locationPoints.map((point, i) => (
                      <div key={i} className="flex items-center justify-between p-5 bg-[#171717]/[0.03] rounded-[12px] border border-[#171717]/5">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-[#171717]/5 flex items-center justify-center text-[#BFA16A]">
                            <Plane size={18} />
                          </div>
                          <span className="text-[#171717] font-bold text-[14px]">{point.name}</span>
                        </div>
                        <span className="text-[#BFA16A] font-bold text-[14px]">{point.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Floor Plans Section Card */}
            <FadeIn direction="up">
              <div id="floor-plans" className="bg-white rounded-[20px] border border-[#171717]/5 p-8 md:p-10 shadow-2xl space-y-10">
                <div className="flex items-center justify-between border-b border-[#171717]/10 pb-4">
                  <h2 className="text-3xl font-bold text-[#171717] tracking-tight">Floor Plans</h2>
                  <button className="flex items-center gap-3 bg-[#BFA16A] hover:bg-[#171717] text-black font-bold py-2 px-6 rounded-full transition-all group shadow-lg">
                    <div className="text-left leading-tight">
                      <p className="text-[8px] uppercase tracking-tighter opacity-70">Download</p>
                      <p className="text-[11px] uppercase tracking-widest">Floor Plan</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center">
                      <Download size={16} />
                    </div>
                  </button>
                </div>
                <div className="overflow-hidden rounded-[15px] border border-[#171717]/5 bg-[#171717]/[0.03]">
                  <table className="w-full text-left">
                    <thead className="bg-[#171717]/5">
                      <tr>
                        <th className="p-6 text-[11px] font-bold text-gray-600 uppercase tracking-widest">Unit Type</th>
                        <th className="p-6 text-[11px] font-bold text-gray-600 uppercase tracking-widest">Area Range</th>
                        <th className="p-6 text-[11px] font-bold text-gray-600 uppercase tracking-widest text-right">Starting Price</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {project.units.map((unit, i) => (
                        <tr key={i} className="hover:bg-[#171717]/[0.02] transition-colors group">
                          <td className="p-6 text-[#171717] font-bold text-[14px]">{unit.type}</td>
                          <td className="p-6 text-gray-600 font-medium text-[13px]">{unit.size}</td>
                          <td className="p-6 text-right">
                            <span className="text-[#BFA16A] font-bold text-[14px]">{unit.price}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </FadeIn>

            {/* Gallery Section Card */}
            <FadeIn direction="up">
              <div id="gallery" className="bg-white rounded-[20px] border border-[#171717]/5 p-8 md:p-10 shadow-2xl space-y-10">
                <div className="border-b border-[#171717]/10 pb-4">
                  <h2 className="text-3xl font-bold text-[#171717] tracking-tight">Image Gallery</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-[400px] md:h-[500px]">
                  {/* Left: Large Image */}
                  <div className="md:col-span-8 rounded-[15px] overflow-hidden cursor-pointer group" onClick={() => openModal(0)}>
                    <img 
                      src={project.gallery[0]} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                      alt="Gallery" 
                    />
                  </div>

                  {/* Right: Two Stacked Images */}
                  <div className="md:col-span-4 grid grid-rows-2 gap-4">
                    <div className="rounded-[15px] overflow-hidden cursor-pointer group" onClick={() => openModal(1)}>
                      <img 
                        src={project.gallery[1]} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                        alt="Gallery" 
                      />
                    </div>
                    <div className="rounded-[15px] overflow-hidden cursor-pointer group relative" onClick={() => openModal(2)}>
                      <img 
                        src={project.gallery[2]} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                        alt="Gallery" 
                      />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="text-[#171717] text-4xl font-bold">+{project.gallery.length - 2}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Sticky Sidebar Form */}
          <div className="lg:col-span-3">
            <div className="sticky top-32 space-y-8">
              <div className="bg-white p-8 rounded-[20px] border border-[#BFA16A]/20 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#BFA16A] to-transparent"></div>
                <h3 className="text-xl font-bold text-[#171717] mb-6 tracking-tight">Register Your Interest</h3>
                <form className="space-y-4">
                  <input type="text" placeholder="Full Name" className="w-full bg-[#171717]/5 border border-[#171717]/10 rounded-[8px] px-4 py-3.5 text-[13px] text-[#171717] focus:border-[#BFA16A] outline-none transition-all" />
                  <input type="email" placeholder="Email Address" className="w-full bg-[#171717]/5 border border-[#171717]/10 rounded-[8px] px-4 py-3.5 text-[13px] text-[#171717] focus:border-[#BFA16A] outline-none transition-all" />
                  <div className="flex gap-2">
                    <select className="w-24 bg-[#171717]/5 border border-[#171717]/10 rounded-[8px] px-2 py-3.5 text-[13px] text-gray-600 outline-none">
                      <option>+971</option>
                      <option>+92</option>
                      <option>+44</option>
                    </select>
                    <input type="text" placeholder="Phone" className="flex-1 bg-[#171717]/5 border border-[#171717]/10 rounded-[8px] px-4 py-3.5 text-[13px] text-[#171717] focus:border-[#BFA16A] outline-none transition-all" />
                  </div>
                  <button className="w-full bg-[#BFA16A] hover:bg-[#171717] text-black font-bold py-4 rounded-[8px] text-[13px] transition-all uppercase tracking-widest shadow-lg">
                    Enquire Now
                  </button>
                </form>
                <div className="mt-8 pt-8 border-t border-[#171717]/5 flex flex-col gap-4">
                  <a href="#" className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-[#25D366]/10 flex items-center justify-center text-[#25D366] group-hover:bg-[#25D366] group-hover:text-[#171717] transition-all">
                      <MessageCircle size={18} />
                    </div>
                    <span className="text-[13px] text-gray-700 font-medium">Chat on WhatsApp</span>
                  </a>
                  <a href="#" className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-[#171717]/5 flex items-center justify-center text-[#BFA16A] group-hover:bg-[#BFA16A] group-hover:text-black transition-all">
                      <Download size={18} />
                    </div>
                    <span className="text-[13px] text-gray-700 font-medium">Download Brochure</span>
                  </a>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#ffffff] to-[#15171e] p-6 rounded-[20px] border border-[#171717]/5 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#BFA16A]">
                  <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200" alt="Faraz Shafi" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-[#171717] font-bold text-[15px]">Faraz Shafi</p>
                  <p className="text-[#BFA16A] text-[11px] font-bold uppercase tracking-widest">Creek Specialist</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mortgage Calculator (Full Width & Centered) */}
        <FadeIn direction="up">
          <section className="py-24 border-t border-[#171717]/5 bg-[#171717]/[0.01]">
            <div className="max-w-5xl mx-auto px-4 space-y-12">
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-bold text-[#171717] tracking-tight">Mortgage Calculator</h2>
                <p className="text-gray-600 text-[16px]">Check your estimated monthly mortgage payment based on property value</p>
              </div>
              <MortgageCalculator initialPrice={1620000} />
            </div>
          </section>
        </FadeIn>

        {/* FAQ Section (Full Width & Centered) */}
        <FadeIn direction="up">
          <section className="py-24 border-t border-[#171717]/5">
            <div className="max-w-4xl mx-auto text-center space-y-12">
              <div className="space-y-4">
                <h2 className="text-4xl font-bold text-[#171717] tracking-tight">Frequently Asked Questions</h2>
                <p className="text-gray-600 text-[16px]">Everything you need to know about {project.title}</p>
              </div>
              <div className="space-y-4 text-left">
                {project.faqs.map((faq, i) => (
                  <div key={i} className="bg-white rounded-[15px] border border-[#171717]/5 overflow-hidden">
                    <button 
                      onClick={() => setOpenFaqIndex(openFaqIndex === i ? null : i)}
                      className="w-full p-6 flex items-center justify-between text-left group"
                    >
                      <span className={`text-[16px] font-bold transition-colors ${openFaqIndex === i ? 'text-[#BFA16A]' : 'text-[#171717] group-hover:text-[#BFA16A]'}`}>
                        {faq.question}
                      </span>
                      <ChevronDown 
                        size={20} 
                        className={`text-gray-500 transition-transform duration-300 ${openFaqIndex === i ? 'rotate-180 text-[#BFA16A]' : ''}`} 
                      />
                    </button>
                    <div className={`transition-all duration-500 ease-in-out ${openFaqIndex === i ? 'max-h-96 opacity-100 p-6 pt-0' : 'max-h-0 opacity-0'}`}>
                      <div className="h-[1px] bg-[#171717]/5 mb-6"></div>
                      <p className="text-gray-600 text-[15px] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </FadeIn>
      </div>

      {/* Gallery Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-4">
          <button onClick={closeModal} className="absolute top-6 right-6 text-[#171717] hover:text-[#BFA16A] z-10"><X size={32} /></button>
          <div className="relative w-full max-w-6xl h-full flex items-center justify-center">
             <img src={project.gallery[currentImageIndex]} className="max-w-full max-h-full object-contain" alt="Gallery" />
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
