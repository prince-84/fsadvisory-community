import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="absolute top-0 w-full z-50 bg-transparent text-[#F8F6F2]">
      <div className="px-[5%] h-24 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex flex-col items-center">
            <span className="text-4xl font-light text-[#BFA16A] leading-none tracking-tight">FS</span>
            <div className="w-full h-[2px] bg-[#BFA16A] mt-1"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-semibold text-[#F8F6F2] leading-none tracking-widest">ADVISORY</span>
            <span className="text-[8px] text-[#BFA16A] font-medium tracking-[0.15em] mt-1 uppercase">Dubai Creek Harbour Specialists</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          <Link href="/" className="text-[11px] font-bold uppercase tracking-widest hover:text-[#BFA16A] transition-colors border-b-2 border-[#BFA16A] pb-1">Home</Link>
          <Link href="/buy" className="text-[11px] font-bold uppercase tracking-widest hover:text-[#BFA16A] transition-colors pb-1 border-b-2 border-transparent">Buy</Link>
          <Link href="/projects" className="text-[11px] font-bold uppercase tracking-widest hover:text-[#BFA16A] transition-colors pb-1 border-b-2 border-transparent">Projects</Link>
          <Link href="/insights" className="text-[11px] font-bold uppercase tracking-widest hover:text-[#BFA16A] transition-colors pb-1 border-b-2 border-transparent">Insights</Link>
          <Link href="/about" className="text-[11px] font-bold uppercase tracking-widest hover:text-[#BFA16A] transition-colors pb-1 border-b-2 border-transparent">About</Link>
          <Link href="/contact" className="text-[11px] font-bold uppercase tracking-widest hover:text-[#BFA16A] transition-colors pb-1 border-b-2 border-transparent">Contact</Link>
        </div>

        <a 
          href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-[#28C76F] text-[#171717] px-5 py-2.5 rounded-sm text-[11px] font-bold hover:bg-[#20ba5a] transition-all uppercase tracking-wider"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
          Chat on WhatsApp
        </a>
      </div>
    </nav>
  );
}
