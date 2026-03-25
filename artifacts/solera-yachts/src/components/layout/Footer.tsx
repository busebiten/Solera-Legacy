import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-white py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
        
        <div className="flex flex-col space-y-4">
          <Link href="/" className="text-3xl font-display tracking-[0.3em] font-medium">
            SOLERA
          </Link>
          <p className="text-sm opacity-60 tracking-wider max-w-xs mt-4">
            Crafted by the Sun, Inspired by the Sea.
          </p>
        </div>

        <div className="flex flex-col space-y-6">
          <h4 className="text-sm uppercase tracking-widest opacity-50">Navigation</h4>
          <nav className="flex flex-col space-y-4">
            <Link href="/" className="text-sm uppercase tracking-wider hover:opacity-70 transition-opacity">Home</Link>
            <Link href="/series" className="text-sm uppercase tracking-wider hover:opacity-70 transition-opacity">Series</Link>
            <Link href="/contact" className="text-sm uppercase tracking-wider hover:opacity-70 transition-opacity">Contact</Link>
          </nav>
        </div>

        <div className="flex flex-col space-y-6">
          <h4 className="text-sm uppercase tracking-widest opacity-50">Contact</h4>
          <div className="flex flex-col space-y-4 text-sm tracking-wider">
            <a href="mailto:info@solerayachts.com" className="hover:opacity-70 transition-opacity">info@solerayachts.com</a>
            <a href="tel:+905327684026" className="hover:opacity-70 transition-opacity">+90 532 768 40 26</a>
          </div>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs opacity-40 tracking-wider">
        <p>&copy; {new Date().getFullYear()} Solera Yachts. All rights reserved.</p>
      </div>
    </footer>
  );
}
