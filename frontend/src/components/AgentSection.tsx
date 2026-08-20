import { MessageCircle, Users, Wallet, Calendar, ShieldCheck } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';

interface AgentSectionProps {
  data?: any;
}

export default function AgentSection({ data }: AgentSectionProps) {
  if (!data?.agent_name) return null;

  return (
    <section className="py-12 bg-[#F8F6F2] overflow-hidden">
      <div className="w-full px-[5%]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Column 1: Image */}
          <FadeIn direction="left" delay={0} className="lg:col-span-3">
            <div className="relative w-full h-full min-h-[400px] lg:min-h-[450px] rounded-[10px] overflow-hidden shadow-2xl bg-[#ffffff]">
              <img 
                src={data?.agent_image ? `http://localhost:8002${data.agent_image}` : 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1000'}
                alt={data?.agent_name}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </FadeIn>

          {/* Column 2: Text Content */}
          <FadeIn direction="up" delay={0.15} className="lg:col-span-5 flex">
            <div className="bg-white p-8 lg:p-10 rounded-[10px] border border-[#171717]/5 shadow-xl w-full flex flex-col justify-center">
              <div>
                <p className="text-[#BFA16A] font-bold text-[10px] uppercase tracking-widest mb-1.5">{data?.agent_tagline}</p>
                <h2 className="text-3xl md:text-4xl font-bold text-[#171717] mb-2">{data?.agent_name}</h2>
                <p className="text-[#BFA16A] font-bold text-[13px]">{data?.agent_role}</p>
              </div>
              
              <div className="space-y-4 text-[13.5px] text-gray-600 leading-relaxed font-medium mt-6">
                {(data?.agent_description || "").split('\n').map((paragraph: string, index: number) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {data?.agent_btn_text && (
                <div className="mt-8">
                  <a href={data.agent_btn_url || "#"} className="bg-[#25D366] text-[#171717] px-6 py-3 rounded-[6px] font-bold flex items-center justify-center lg:justify-start gap-2 hover:bg-[#20ba5a] transition-all text-[13px] shadow-lg inline-flex">
                    <MessageCircle size={18} />
                    {data.agent_btn_text}
                  </a>
                </div>
              )}
            </div>
          </FadeIn>

          {/* Column 3: Stats Card */}
          <FadeIn direction="right" delay={0.3} className="lg:col-span-4 flex">
            <div className="bg-white p-8 lg:p-10 rounded-[10px] border border-[#171717]/5 shadow-xl w-full flex flex-col justify-center">
              <div className="grid grid-cols-[auto_100px_1fr] items-center gap-x-5 gap-y-10">
                {data?.agent_stat1_value && (
                  <>
                    {data?.agent_stat1_icon ? (
                      <img src={`http://localhost:8002${data.agent_stat1_icon}`} alt="Stat 1" className="w-6 h-6 object-contain" />
                    ) : <Users className="text-[#BFA16A]" size={24} strokeWidth={1.5} />}
                    <span className="text-[#BFA16A] text-[17px] font-bold">{data.agent_stat1_value}</span>
                    <span className="text-gray-600 text-[12px] font-medium leading-tight">{data.agent_stat1_label}</span>
                  </>
                )}
                
                {data?.agent_stat2_value && (
                  <>
                    {data?.agent_stat2_icon ? (
                      <img src={`http://localhost:8002${data.agent_stat2_icon}`} alt="Stat 2" className="w-6 h-6 object-contain" />
                    ) : <Wallet className="text-[#BFA16A]" size={24} strokeWidth={1.5} />}
                    <span className="text-[#BFA16A] text-[17px] font-bold whitespace-nowrap">{data.agent_stat2_value}</span>
                    <span className="text-gray-600 text-[12px] font-medium leading-tight">{data.agent_stat2_label}</span>
                  </>
                )}

                {data?.agent_stat3_value && (
                  <>
                    {data?.agent_stat3_icon ? (
                      <img src={`http://localhost:8002${data.agent_stat3_icon}`} alt="Stat 3" className="w-6 h-6 object-contain" />
                    ) : <Calendar className="text-[#BFA16A]" size={24} strokeWidth={1.5} />}
                    <span className="text-[#BFA16A] text-[17px] font-bold">{data.agent_stat3_value}</span>
                    <span className="text-gray-600 text-[12px] font-medium leading-tight">{data.agent_stat3_label}</span>
                  </>
                )}

                {data?.agent_stat4_value && (
                  <>
                    {data?.agent_stat4_icon ? (
                      <img src={`http://localhost:8002${data.agent_stat4_icon}`} alt="Stat 4" className="w-6 h-6 object-contain" />
                    ) : <ShieldCheck className="text-[#BFA16A]" size={24} strokeWidth={1.5} />}
                    <span className="text-[#BFA16A] text-[17px] font-bold">{data.agent_stat4_value}</span>
                    <span className="text-gray-600 text-[12px] font-medium leading-tight">{data.agent_stat4_label}</span>
                  </>
                )}
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
