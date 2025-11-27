import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Menu, Bell, Heart, Home, Users, BarChart3 } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-nepal-cream/90 backdrop-blur-md border-b-2 border-nepal-red/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-nepal-red rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-2xl text-nepal-red leading-none">SPASHTA</span>
              <span className="font-sans text-xs text-stone-500 font-medium tracking-widest">NEPAL</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {[
              { path: '/', label: 'Home' },
              { path: '/punya', label: 'Punya Kosh' },
              { path: '/causes', label: 'Causes' },
              { path: '/salaries', label: 'Transparency' },
            ].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-sans font-medium text-sm tracking-wide transition-colors ${
                  isActive(link.path) ? 'text-nepal-red' : 'text-stone-600 hover:text-nepal-red'
                }`}
              >
                {link.label.toUpperCase()}
              </Link>
            ))}
            <Link to="/causes" className="bg-nepal-red text-white px-6 py-2 rounded-full font-bold shadow-md hover:bg-red-800 transition-all flex items-center space-x-2">
               <span>DONATE</span>
               <Heart className="w-4 h-4 fill-white" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <Menu className="w-6 h-6 text-stone-800" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-stone-100">
           <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
             <Link to="/" className="block px-3 py-2 text-base font-medium text-stone-800 hover:text-nepal-red">Home</Link>
             <Link to="/punya" className="block px-3 py-2 text-base font-medium text-stone-800 hover:text-nepal-red">Punya Kosh</Link>
             <Link to="/causes" className="block px-3 py-2 text-base font-medium text-stone-800 hover:text-nepal-red">Causes</Link>
             <Link to="/salaries" className="block px-3 py-2 text-base font-medium text-stone-800 hover:text-nepal-red">Transparency</Link>
           </div>
        </div>
      )}
    </nav>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-nepal-cream flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <footer className="bg-stone-900 text-stone-400 py-12 border-t-4 border-nepal-gold">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
             <h3 className="font-sacred text-2xl text-white mb-4">स्पष्ट नेपाल</h3>
             <p className="text-sm leading-relaxed">
               Connecting the global Nepali diaspora to the heart of the Himalayas. 
               100% transparent. 100% impact.
             </p>
          </div>
          <div className="flex flex-col space-y-2 items-center md:items-start">
             <span className="text-white font-bold uppercase tracking-widest text-xs mb-2">Platform</span>
             <Link to="/punya" className="hover:text-nepal-gold transition">Punya Kosh</Link>
             <Link to="/salaries" className="hover:text-nepal-gold transition">Public Salaries</Link>
             <Link to="/track" className="hover:text-nepal-gold transition">Live Tracking</Link>
          </div>
          <div className="flex flex-col items-center md:items-start">
            <span className="text-white font-bold uppercase tracking-widest text-xs mb-2">Legal</span>
            <p className="text-xs">Reg. No: 12839/081/082</p>
            <p className="text-xs">Social Welfare Council: 45992</p>
            <p className="text-xs mt-4">© 2082 Spashta Nepal. Made with ❤️ in Kathmandu.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
