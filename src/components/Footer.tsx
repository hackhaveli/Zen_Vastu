import { Compass, Mail, Phone, MapPin, MessageCircle, Sparkles, ArrowRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenBooking: () => void;
}

export function Footer({ onNavigate, onOpenBooking }: FooterProps) {
  return (
    <footer className="bg-[#122218] text-vastu-ivory border-t border-vastu-gold/30">
      {/* Top Blessing Banner */}
      <div className="border-b border-white/10 py-8 px-4 sm:px-6 lg:px-8 bg-[#183125]/60">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2 text-vastu-gold text-xs font-sans font-semibold uppercase tracking-widest">
              <Sparkles className="w-4 h-4" />
              <span>Vedic Blessing</span>
            </div>
            <p className="font-serif italic text-lg sm:text-xl text-[#FAF7F2]">
              “सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः • May All Beings Inhabit Peaceful & Harmonious Spaces.”
            </p>
          </div>

          <button
            onClick={onOpenBooking}
            className="bg-vastu-gold hover:bg-vastu-goldLight text-vastu-forestDark px-6 py-3 rounded-sm text-xs font-sans font-bold uppercase tracking-wider shadow-sm flex items-center gap-2 flex-shrink-0"
          >
            <span>Begin Your Space Harmony</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-vastu-forest text-vastu-gold flex items-center justify-center border border-vastu-gold/30">
                <Compass className="w-5 h-5 animate-spin-slow text-vastu-gold" />
              </div>
              <div>
                <span className="font-serif text-2xl font-semibold tracking-wider text-white">
                  ZEN VASTU
                </span>
                <span className="block text-[9px] tracking-[0.25em] uppercase font-sans text-vastu-gold font-medium">
                  Sacred Architecture & Living
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#E8E1D3]/80 font-sans leading-relaxed max-w-sm font-light">
              Thoughtful Vastu consultations, 16-zone energy blueprints, and authentic consecrated remedial artifacts for residences, executive workplaces, and industrial plants worldwide.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://wa.me/919711855879"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-vastu-gold hover:text-vastu-forestDark text-white flex items-center justify-center transition-all border border-white/10"
                title="WhatsApp Direct"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="tel:+919711855879"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-vastu-gold hover:text-vastu-forestDark text-white flex items-center justify-center transition-all border border-white/10"
                title="Phone Call"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="mailto:hello@zenvastu.in"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-vastu-gold hover:text-vastu-forestDark text-white flex items-center justify-center transition-all border border-white/10"
                title="Email Support"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif font-semibold text-base text-vastu-gold">
              Explore
            </h4>
            <ul className="space-y-2 text-xs font-sans text-[#E8E1D3]/80">
              <li>
                <button onClick={() => onNavigate('hero')} className="hover:text-vastu-gold transition-colors">
                  Home Sanctuary
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('directions')} className="hover:text-vastu-gold transition-colors">
                  8 Directions Compass
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('elements')} className="hover:text-vastu-gold transition-colors">
                  5 Sacred Elements
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-vastu-gold transition-colors">
                  Sacred Collection
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('method')} className="hover:text-vastu-gold transition-colors">
                  The Zen Method
                </button>
              </li>
            </ul>
          </div>

          {/* Consultation Services */}
          <div className="space-y-3">
            <h4 className="font-serif font-semibold text-base text-vastu-gold">
              Consultations
            </h4>
            <ul className="space-y-2 text-xs font-sans text-[#E8E1D3]/80">
              <li>
                <button onClick={() => onNavigate('consultations')} className="hover:text-vastu-gold transition-colors">
                  Residential Vastu Audit
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('consultations')} className="hover:text-vastu-gold transition-colors">
                  Office & Corporate Vastu
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('consultations')} className="hover:text-vastu-gold transition-colors">
                  Factory & Industrial Vastu
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('consultations')} className="hover:text-vastu-gold transition-colors">
                  Global Online CAD Audit
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('consultations')} className="hover:text-vastu-gold transition-colors">
                  Pre-Purchase Plot Analysis
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="font-serif font-semibold text-base text-vastu-gold">
              Reach Us
            </h4>
            <div className="space-y-2.5 text-xs font-sans text-[#E8E1D3]/80">
              <a href="tel:+919711855879" className="flex items-center gap-2 hover:text-vastu-gold transition-colors">
                <Phone className="w-3.5 h-3.5 text-vastu-gold flex-shrink-0" />
                <span>+91 97118 55879</span>
              </a>
              <a href="tel:+919305408166" className="flex items-center gap-2 hover:text-vastu-gold transition-colors">
                <Phone className="w-3.5 h-3.5 text-vastu-gold flex-shrink-0" />
                <span>+91 93054 08166</span>
              </a>
              <a href="mailto:hello@zenvastu.in" className="flex items-center gap-2 hover:text-vastu-gold transition-colors">
                <Mail className="w-3.5 h-3.5 text-vastu-gold flex-shrink-0" />
                <span>hello@zenvastu.in</span>
              </a>
              <div className="flex items-center gap-2 text-[#E8E1D3]/70 pt-1">
                <MapPin className="w-3.5 h-3.5 text-vastu-gold flex-shrink-0" />
                <span>Mumbai • New Delhi • Dubai</span>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Elemental Balance Markers */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#E8E1D3]/60 font-sans">
          <div className="flex items-center gap-2">
            <span>Elemental Harmony:</span>
            <div className="flex gap-1.5">
              <span className="w-4 h-1.5 rounded-full bg-[#8B5E3C]" title="Prithvi (Earth)" />
              <span className="w-4 h-1.5 rounded-full bg-[#34657F]" title="Jal (Water)" />
              <span className="w-4 h-1.5 rounded-full bg-[#B44436]" title="Agni (Fire)" />
              <span className="w-4 h-1.5 rounded-full bg-[#52795D]" title="Vayu (Air)" />
              <span className="w-4 h-1.5 rounded-full bg-[#C5A059]" title="Akash (Space)" />
            </div>
          </div>

          <div>
            © {new Date().getFullYear()} Zen Vastu. All Rights Reserved. Sacred Architecture & Living.
          </div>
        </div>
      </div>
    </footer>
  );
}
