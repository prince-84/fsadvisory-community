import { CheckCircle2, TrendingUp, ShieldCheck, Target } from 'lucide-react';
import FadeIn from '@/components/animations/FadeIn';

export default function StatsSection({ data }: { data?: any }) {
  const defaultPoints = [
    { year: "2021", value: "0.5M" },
    { year: "2022", value: "1.5M" },
    { year: "2023", value: "2.1M" },
    { year: "2024", value: "2.2M" },
    { year: "2025", value: "2.5M" }
  ];
  let chartPoints = defaultPoints;
  if (data?.stats_chart_points) {
    const parsed = data.stats_chart_points.split(',').map((s: string) => {
      const parts = s.split(':');
      if (parts.length === 2) return { year: parts[0].trim(), value: parts[1].trim() };
      return null;
    }).filter(Boolean) as {year: string, value: string}[];
    if (parsed.length > 0) chartPoints = parsed;
  }
  const defaultBullets = [
    "Strategic location with Downtown directly across the creek",
    "Emaar master development with world-class infrastructure",
    "High rental demand and strong capital appreciation",
    "Future-ready community with green spaces & waterfront living"
  ];
  let bullets = defaultBullets;
  if (data?.stats_bullets) {
    bullets = data.stats_bullets.split('\n').filter((b: string) => b.trim() !== "");
  }
  const xCoords = [60, 140, 220, 300, 380];
  const getY = (valStr: string) => {
    const val = parseFloat(valStr.replace(/[^0-9.]/g, ''));
    if (isNaN(val)) return 180;
    const y = 180 - ((val - 0.5) / 2.0) * 160;
    return Math.max(20, Math.min(180, y));
  };
  let pathD = "";
  chartPoints.forEach((p, i) => {
    if (i >= 5) return;
    const x = xCoords[i];
    const y = getY(p.value);
    if (i === 0) pathD += `M ${x} ${y} `;
    else {
      const prevX = xCoords[i - 1];
      const prevY = getY(chartPoints[i - 1].value);
      pathD += `C ${prevX + 30} ${prevY}, ${x - 30} ${y}, ${x} ${y} `;
    }
  });

  return (
    <section className="py-12 bg-[#F8F6F2] overflow-hidden">
      <div className="w-full px-[5%]">
        <FadeIn direction="up">
          <div className="mb-8">
            <p className="text-[#BFA16A] font-bold tracking-widest text-[10px] uppercase mb-1">{data?.stats_tagline || "Market Insights"}</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#171717]">{data?.stats_heading || "Why Investors Are Choosing Creek Harbour"}</h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Chart Block */}
          <FadeIn direction="left" delay={0.1} className="lg:col-span-6">
            <div className="bg-white p-6 rounded-[10px] border border-[#171717]/5 flex flex-col justify-between shadow-lg">
            <h3 className="font-bold text-[#171717] text-[15px] mb-8">
              {data?.stats_chart_title || "Average Price Trend (AED)"}
            </h3>
            
            <div className="relative w-full h-48">
              {/* Custom SVG Line Chart */}
              <svg className="w-full h-full overflow-visible" viewBox="0 0 400 200" preserveAspectRatio="none">
                {/* Grid Lines & Y-Axis */}
                <line x1="40" y1="20" x2="400" y2="20" stroke="#ffffff10" strokeWidth="1" />
                <text x="30" y="24" fill="#888" fontSize="10" textAnchor="end">2.5M</text>
                
                <line x1="40" y1="60" x2="400" y2="60" stroke="#ffffff10" strokeWidth="1" />
                <text x="30" y="64" fill="#888" fontSize="10" textAnchor="end">2.0M</text>

                <line x1="40" y1="100" x2="400" y2="100" stroke="#ffffff10" strokeWidth="1" />
                <text x="30" y="104" fill="#888" fontSize="10" textAnchor="end">1.5M</text>

                <line x1="40" y1="140" x2="400" y2="140" stroke="#ffffff10" strokeWidth="1" />
                <text x="30" y="144" fill="#888" fontSize="10" textAnchor="end">1.0M</text>

                <line x1="40" y1="180" x2="400" y2="180" stroke="#ffffff10" strokeWidth="1" />
                <text x="30" y="184" fill="#888" fontSize="10" textAnchor="end">0.5M</text>

                <line x1="40" y1="20" x2="40" y2="180" stroke="#ffffff20" strokeWidth="1" />

                {/* X-Axis */}
                {chartPoints.map((p, i) => i < 5 && (
                  <text key={`x-${i}`} x={xCoords[i]} y="198" fill="#888" fontSize="10" textAnchor="middle">{p.year}</text>
                ))}

                {/* Line Path */}
                <path 
                  d={pathD} 
                  fill="none" 
                  stroke="#BFA16A" 
                  strokeWidth="3" 
                  strokeLinecap="round"
                />

                {/* Data Points */}
                {chartPoints.map((p, i) => i < 5 && (
                  <circle key={`pt-${i}`} cx={xCoords[i]} cy={getY(p.value)} r="4" fill="#15171e" stroke="#BFA16A" strokeWidth="2" />
                ))}
              </svg>
            </div>
            </div>
          </FadeIn>

          {/* Quick Stats Block */}
          <FadeIn direction="up" delay={0.2} className="lg:col-span-3">
            <div className="bg-white p-8 rounded-[10px] border border-[#171717]/5 flex flex-col justify-center space-y-8 shadow-lg h-full">
            <div className="flex items-center gap-4">
              <div className="text-[#BFA16A]">
                <TrendingUp size={32} strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-[16px] font-bold text-[#171717] mb-0.5">{data?.stats_box1_title || "15-25%"}</div>
                <div className="text-[11px] text-gray-600 font-medium whitespace-pre-line">{data?.stats_box1_sub || "Expected Growth\n(Next 3 Years)"}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-[#BFA16A]">
                <ShieldCheck size={32} strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-[16px] font-bold text-[#171717] mb-0.5">{data?.stats_box2_title || "High Rental Yield"}</div>
                <div className="text-[11px] text-gray-600 font-medium whitespace-pre-line">{data?.stats_box2_sub || "6-7% Average"}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="text-[#BFA16A]">
                <Target size={32} strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-[16px] font-bold text-[#171717] mb-0.5">{data?.stats_box3_title || "Limited Supply"}</div>
                <div className="text-[11px] text-gray-600 font-medium whitespace-pre-line">{data?.stats_box3_sub || "Strong Demand"}</div>
              </div>
            </div>
          </div>
          </FadeIn>

          {/* Checklist Block */}
          <FadeIn direction="right" delay={0.3} className="lg:col-span-3">
            <div className="flex flex-col justify-between py-2 h-full">
            <div className="space-y-5">
              {bullets.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="text-[#BFA16A] shrink-0 mt-0.5" size={18} strokeWidth={2} />
                  <p className="text-[12px] text-gray-700 font-medium leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
            {data?.stats_btn_url ? (
              <a href={data.stats_btn_url} className="w-full bg-[#BFA16A] hover:bg-[#A88B5A] text-[#ffffff] font-bold py-3.5 rounded-[4px] text-[13px] transition-all mt-6 shadow-md text-center block">
                {data?.stats_btn_text || "Download Full Investment Report"}
              </a>
            ) : (
              <button className="w-full bg-[#BFA16A] hover:bg-[#A88B5A] text-[#ffffff] font-bold py-3.5 rounded-[4px] text-[13px] transition-all mt-6 shadow-md">
                {data?.stats_btn_text || "Download Full Investment Report"}
              </button>
            )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
