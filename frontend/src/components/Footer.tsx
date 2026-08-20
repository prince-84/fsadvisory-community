import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#F8F6F2] pt-16 pb-8 border-t border-[#171717]/5">
      <div className="w-full px-[5%]">
        <div className="flex flex-col lg:flex-row justify-between gap-12 mb-12">
          {/* Column 1: Logo */}
          <div className="lg:w-1/6">
            <a href="/" className="flex items-center gap-3 mb-4">
              <div className="flex flex-col items-center">
                <span className="text-4xl font-light text-[#BFA16A] leading-none tracking-tight">FS</span>
                <div className="w-full h-[2px] bg-[#BFA16A] mt-1"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-semibold text-[#171717]/90 leading-none tracking-widest">ADVISORY</span>
                <span className="text-[8px] text-[#BFA16A] font-medium tracking-[0.15em] mt-1 uppercase">Dubai Creek Harbour Specialists</span>
              </div>
            </a>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:w-1/6">
            <h4 className="font-bold text-[13px] mb-6 text-[#171717]">Quick Links</h4>
            <ul className="space-y-3 text-[12px] text-gray-600 font-medium">
              <li><a href="/" className="hover:text-[#BFA16A] transition-colors">Home</a></li>
              <li><a href="/buy" className="hover:text-[#BFA16A] transition-colors">Buy</a></li>
              <li><a href="/insights" className="hover:text-[#BFA16A] transition-colors">Insights</a></li>
              <li><a href="/about" className="hover:text-[#BFA16A] transition-colors">About</a></li>
              <li><a href="/contact" className="hover:text-[#BFA16A] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Listings */}
          <div className="lg:w-1/6">
            <h4 className="font-bold text-[13px] mb-6 text-[#171717]">Listings</h4>
            <ul className="space-y-3 text-[12px] text-gray-600 font-medium">
              <li><a href="#" className="hover:text-[#BFA16A] transition-colors">1 Bedroom</a></li>
              <li><a href="#" className="hover:text-[#BFA16A] transition-colors">2 Bedroom</a></li>
              <li><a href="#" className="hover:text-[#BFA16A] transition-colors">3 Bedroom</a></li>
              <li><a href="#" className="hover:text-[#BFA16A] transition-colors">Penthouses</a></li>
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div className="lg:w-1/6">
            <h4 className="font-bold text-[13px] mb-6 text-[#171717]">Resources</h4>
            <ul className="space-y-3 text-[12px] text-gray-600 font-medium">
              <li><a href="#" className="hover:text-[#BFA16A] transition-colors">Investment Guide</a></li>
              <li><a href="#" className="hover:text-[#BFA16A] transition-colors">Market Insights</a></li>
              <li><a href="#" className="hover:text-[#BFA16A] transition-colors">Payment Plans</a></li>
              <li><a href="#" className="hover:text-[#BFA16A] transition-colors">Area Guide</a></li>
            </ul>
          </div>

          {/* Column 5: Contact Us */}
          <div className="lg:w-1/6">
            <h4 className="font-bold text-[13px] mb-6 text-[#171717]">Contact Us</h4>
            <ul className="space-y-4 text-[12px] text-gray-600 font-medium">
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-[#171717]" />
                +971 50 123 4567
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-[#171717]" />
                hello@fsadvisory.com
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={14} className="text-[#171717]" />
                Dubai, UAE
              </li>
            </ul>
            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-[#171717] hover:text-[#BFA16A] transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="text-[#171717] hover:text-[#BFA16A] transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="text-[#171717] hover:text-[#BFA16A] transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="#" className="text-[#171717] hover:text-[#BFA16A] transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#171717]/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-gray-500 font-medium">© 2026 FS Advisory. All Rights Reserved.</p>
          <div className="flex gap-6 text-[11px] text-gray-500 font-medium">
            <a href="#" className="hover:text-[#171717] transition-colors">Privacy Policy</a>
            <span>·</span>
            <a href="#" className="hover:text-[#171717] transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
