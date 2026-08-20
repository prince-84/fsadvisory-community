import Link from 'next/link';
import { MapPin, Bed, Wallet, Calendar, Maximize, Heart, Building2 } from 'lucide-react';

interface UpcomingCardProps {
  property: {
    id: number;
    title: string;
    price: string;
    location: string;
    paymentPlan?: string;
    handover?: string;
    bedrooms?: string;
    area?: string;
    propertyTypes?: string;
    tag?: string;
    image: string;
    developer?: string;
    community?: string;
  }
}

export default function UpcomingCard({ property }: UpcomingCardProps) {
  const slug = (property.title || "").toLowerCase().replace(/ /g, '-');

  const displayBedrooms = property.bedrooms 
    ? (property.bedrooms.toLowerCase().includes('bed') || property.bedrooms.toLowerCase().includes('br') 
        ? property.bedrooms 
        : `${property.bedrooms} Bedroom`) 
    : '';

  return (
    <Link href={`/projects/${slug}`} className="block h-full group">
      <div className="bg-[#ffffff] rounded-[10px] overflow-hidden border border-[#171717]/5 group-hover:border-[#BFA16A]/30 transition-all flex flex-col h-full shadow-lg">
        <div className="relative h-[200px] overflow-hidden">
          <img 
            src={property.image} 
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          
          {property.tag && (
            <div className="absolute top-4 left-4 bg-[#BFA16A] text-[#171717] text-[10px] font-bold px-3 py-1.5 uppercase tracking-wider rounded-[4px] shadow-lg">
              {property.tag}
            </div>
          )}

          {property.propertyTypes && (
            <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap max-w-[80%]">
              {property.propertyTypes.split(',').map((type, idx) => type.trim() ? (
                <span key={idx} className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-[4px] border border-white/20 shadow-md">
                  {type.trim()}
                </span>
              ) : null)}
            </div>
          )}
        </div>

        <div className="p-5 flex flex-col flex-1 justify-between">
          <div className="mb-6">
            <h3 className="font-bold text-[20px] text-[#171717] tracking-wide leading-tight mb-4 group-hover:text-[#BFA16A] transition-colors">{property.title}</h3>
            
            <div className="space-y-3">
              {(property.community || property.location || displayBedrooms) && (
                <div className="flex items-center justify-between gap-3 text-[14px] text-gray-600 font-medium">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    {(property.community || property.location) && (
                      <>
                        <MapPin size={16} className="text-[#BFA16A] shrink-0" />
                        <span className="truncate">{property.community || property.location}</span>
                      </>
                    )}
                  </div>
                  {displayBedrooms && (
                    <div className="flex items-center gap-2 shrink-0">
                      <Bed size={16} className="text-[#BFA16A]" />
                      <span>{displayBedrooms}</span>
                    </div>
                  )}
                </div>
              )}
              {(property.developer || property.area) && (
                <div className="flex items-center justify-between gap-3 text-[14px] text-gray-600 font-medium">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    {property.developer && (
                      <>
                        <Building2 size={16} className="text-[#BFA16A] shrink-0" />
                        <span className="truncate">{property.developer}</span>
                      </>
                    )}
                  </div>
                  {property.area && (
                    <div className="flex items-center gap-2 shrink-0">
                      <Maximize size={16} className="text-[#BFA16A]" />
                      <span>{property.area} Sq.Ft</span>
                    </div>
                  )}
                </div>
              )}
              {property.paymentPlan && (
                <div className="flex items-center gap-3 text-[14px] text-gray-600 font-medium">
                  <Wallet size={16} className="text-[#BFA16A] shrink-0" />
                  <span className="truncate">{property.paymentPlan}</span>
                </div>
              )}
              {property.handover && (
                <div className="flex items-center gap-3 text-[14px] text-gray-600 font-medium">
                  <Calendar size={16} className="text-[#BFA16A] shrink-0" />
                  <span className="truncate">{property.handover}</span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-auto">
            <div className="w-full bg-[#BFA16A] group-hover:bg-[#A88B5A] text-[#ffffff] py-3 rounded-[4px] text-[13px] font-bold transition-all text-center shadow-md">
              View Project Details
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
