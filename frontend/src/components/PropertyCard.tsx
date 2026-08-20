import { Heart, MapPin, Building2, Bed, Maximize } from 'lucide-react';

interface PropertyCardProps {
  property: {
    id: number;
    title: string;
    type?: string;
    price: string;
    bedrooms: string;
    area?: string;
    roi: string;
    tag?: string;
    image: string;
    propertyTypes?: string;
    developer?: string;
    community?: string;
    location?: string;
  }
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const isHandover = property.roi?.toLowerCase().includes('handover') || false;
  const displayBedrooms = property.bedrooms 
    ? (property.bedrooms.toLowerCase().includes('bed') || property.bedrooms.toLowerCase().includes('br') 
        ? property.bedrooms 
        : `${property.bedrooms} Beds`) 
    : '';

  return (
    <div className="group bg-[#ffffff] rounded-[10px] overflow-hidden border border-[#171717]/5 hover:border-[#BFA16A]/30 transition-all flex flex-col h-full shadow-lg">
      <div className="relative h-[220px] overflow-hidden">
        <img 
          src={property.image} 
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {property.tag && (
          <div className="absolute top-4 left-4 bg-[#BFA16A] text-[#171717] text-[10px] font-bold px-3 py-1.5 uppercase tracking-wider rounded-[4px] shadow-lg z-10">
            {property.tag}
          </div>
        )}
        <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full cursor-pointer hover:bg-white hover:text-red-500 transition-colors shadow-lg z-10">
          <Heart size={16} />
        </div>

        {property.propertyTypes && (
          <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap max-w-[80%] z-10">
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
            </div>
          </div>

          <div className="space-y-4 mt-auto">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-gray-600 text-[10px] mb-1 font-semibold tracking-wider">Starting from</span>
                <span className="text-[#BFA16A] font-bold text-[15px]">AED {property.price}</span>
              </div>
              <div className={`font-bold text-[10px] ${isHandover ? 'text-gray-600' : 'text-[#25D366]'}`}>
                {isHandover || property.roi?.toLowerCase().includes('roi') ? property.roi : (property.roi ? `ROI ${property.roi}` : '')}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button className="bg-[#BFA16A] hover:bg-[#A88B5A] text-white py-2.5 rounded-[4px] text-[11px] font-bold transition-all shadow-md">
                View Details
              </button>
              <button className="bg-[#25D366] text-white py-2.5 rounded-[4px] text-[11px] font-bold hover:bg-[#20ba5a] transition-all flex items-center justify-center gap-1.5">
                <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></svg>
                WhatsApp
              </button>
            </div>
          </div>
        </div>
    </div>
  );
}
