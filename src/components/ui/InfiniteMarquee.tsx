import { Sparkles, Compass, Shield, Award, CheckCircle } from 'lucide-react';

export function InfiniteMarquee() {
  const tickerItems = [
    { icon: Sparkles, text: 'ॐ वास्तुपुरुषाय नमः' },
    { icon: Shield, text: '100% Non-Demolition Space Alignment' },
    { icon: Compass, text: '16-Zone Precision Energy Mapping' },
    { icon: Award, text: '5,000+ Harmonized Homes & Workplaces' },
    { icon: CheckCircle, text: 'Delhi • Mumbai • Bengaluru • Dubai • London • Singapore' },
    { icon: Sparkles, text: 'Panchamahabhuta Elemental Balance' },
    { icon: Compass, text: 'CAD Degree Orientation Analysis' },
  ];

  return (
    <div className="relative overflow-hidden bg-[#122218] border-y border-vastu-gold/30 py-3.5 select-none">
      {/* Subtle Gradient Shadows on Edges */}
      <div className="pointer-events-none absolute left-0 inset-y-0 w-24 bg-gradient-to-r from-[#122218] to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 inset-y-0 w-24 bg-gradient-to-l from-[#122218] to-transparent z-10" />

      <div className="flex w-max animate-marquee gap-8">
        {[...tickerItems, ...tickerItems, ...tickerItems].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="inline-flex items-center gap-2.5 text-xs font-sans uppercase tracking-[0.18em] text-[#E8E1D3]/90 font-medium"
            >
              <Icon className="w-3.5 h-3.5 text-vastu-gold flex-shrink-0" />
              <span>{item.text}</span>
              <span className="text-vastu-gold/40 ml-4 font-normal">•</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
