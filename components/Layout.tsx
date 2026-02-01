
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { TRANSLATIONS } from '../constants';
import { Menu, X, ShoppingCart, User, Phone, Mail, Facebook, Instagram, Linkedin, ArrowRight } from 'lucide-react';

const Header: React.FC = () => {
  const { lang, setLang, user, isAdmin } = useAppContext();
  const t = TRANSLATIONS[lang];
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="main-header sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      {/* Top Bar */}
      <div className="bg-gray-900 text-white py-2 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1"><Phone size={14} className="text-primary-400" /> 01764471819</span>
            <span className="flex items-center gap-1"><Mail size={14} className="text-primary-400" /> templatebazarbd@gmail.com</span>
          </div>
          <div className="language-selector flex gap-2">
            <button 
              onClick={() => setLang('bn')} 
              className={`px-3 py-1 rounded text-xs transition-colors ${lang === 'bn' ? 'bg-primary-500 text-white' : 'hover:bg-gray-800'}`}
            >
              বাংলা
            </button>
            <button 
              onClick={() => setLang('en')} 
              className={`px-3 py-1 rounded text-xs transition-colors ${lang === 'en' ? 'bg-primary-500 text-white' : 'hover:bg-gray-800'}`}
            >
              English
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="main-nav py-4 border-b border-gray-100">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">TB</div>
            <span className="font-bold text-xl text-gray-900 hidden sm:block">Template Bazar <span className="text-primary-500">BD</span></span>
          </Link>

          <ul className="hidden lg:flex items-center gap-8 font-medium text-gray-700">
            <li><Link to="/" className="hover:text-primary-500 transition-colors">{t.home}</Link></li>
            <li><Link to="/templates" className="hover:text-primary-500 transition-colors">{t.templates}</Link></li>
            <li><Link to="/services" className="hover:text-primary-500 transition-colors">{t.services}</Link></li>
            <li><Link to="/about" className="hover:text-primary-500 transition-colors">{t.aboutUs}</Link></li>
            <li><Link to="/contact" className="hover:text-primary-500 transition-colors">{t.contact}</Link></li>
          </ul>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2">
              {isAdmin ? (
                 <Link to="/admin" className="px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium">{t.adminPanel}</Link>
              ) : user ? (
                 <Link to="/dashboard" className="px-4 py-2 bg-gray-100 text-gray-900 rounded-lg text-sm font-medium">{t.dashboard}</Link>
              ) : (
                <>
                  <Link to="/login" className="text-sm font-medium hover:text-primary-500">{t.login}</Link>
                  <Link to="/register" className="px-4 py-2 bg-primary-500 text-white rounded-lg text-sm font-medium shadow-lg shadow-primary-500/20 hover:bg-primary-600 transition-all">{t.register}</Link>
                </>
              )}
            </div>
            <button className="lg:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b shadow-xl p-4 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
             <Link to="/" className="p-2 border-b" onClick={() => setIsMenuOpen(false)}>{t.home}</Link>
             <Link to="/templates" className="p-2 border-b" onClick={() => setIsMenuOpen(false)}>{t.templates}</Link>
             <Link to="/services" className="p-2 border-b" onClick={() => setIsMenuOpen(false)}>{t.services}</Link>
             <Link to="/about" className="p-2 border-b" onClick={() => setIsMenuOpen(false)}>{t.aboutUs}</Link>
             <Link to="/contact" className="p-2 border-b" onClick={() => setIsMenuOpen(false)}>{t.contact}</Link>
             <div className="flex flex-col gap-2 pt-2">
                <Link to="/login" className="p-2 text-center bg-gray-100 rounded" onClick={() => setIsMenuOpen(false)}>{t.login}</Link>
                <Link to="/register" className="p-2 text-center bg-primary-500 text-white rounded" onClick={() => setIsMenuOpen(false)}>{t.register}</Link>
             </div>
             <div className="flex justify-center gap-4 pt-4 border-t">
                <button onClick={() => {setLang('bn'); setIsMenuOpen(false)}} className={`p-2 px-4 rounded ${lang === 'bn' ? 'bg-primary-500 text-white' : 'bg-gray-100'}`}>বাংলা</button>
                <button onClick={() => {setLang('en'); setIsMenuOpen(false)}} className={`p-2 px-4 rounded ${lang === 'en' ? 'bg-primary-500 text-white' : 'bg-gray-100'}`}>English</button>
             </div>
          </div>
        )}
      </nav>
    </header>
  );
};

const Footer: React.FC = () => {
  const { lang } = useAppContext();
  const t = TRANSLATIONS[lang];

  return (
    <footer className="main-footer bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1 */}
          <div className="footer-col">
            <h3 className="text-xl font-bold mb-6">Template Bazar BD</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              {lang === 'bn' ? 'বাংলাদেশের সেরা ওয়েবসাইট ও ল্যান্ডিং পেজ টেম্পলেট মার্কেটপ্লেস' : 'The best website and landing page template marketplace in Bangladesh'}
            </p>
            <div className="social-links flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition-all"><Facebook size={20} /></a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition-all"><Instagram size={20} /></a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition-all"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Column 2 */}
          <div className="footer-col">
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="flex flex-col gap-3 text-gray-400">
              <li><Link to="/templates" className="hover:text-white transition-colors">টেম্পলেট</Link></li>
              <li><Link to="/categories" className="hover:text-white transition-colors">ক্যাটাগরি</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">সেবাসমূহ</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">{t.aboutUs}</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="footer-col">
            <h4 className="text-lg font-bold mb-6">Support</h4>
            <ul className="flex flex-col gap-3 text-gray-400">
              <li><Link to="/contact" className="hover:text-white transition-colors">যোগাযোগ</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">শর্তাবলী</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">গোপনীয়তা নীতি</Link></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="footer-col">
            <h4 className="text-lg font-bold mb-6">Contact</h4>
            <ul className="flex flex-col gap-4 text-gray-400">
              <li className="flex gap-3"><Phone size={18} className="text-primary-500" /> 01764471819</li>
              <li className="flex gap-3"><Mail size={18} className="text-primary-500" /> templatebazarbd@gmail.com</li>
              <li>
                <a href="https://wa.me/8801764471819" target="_blank" className="inline-flex items-center gap-2 bg-secondary-500 text-white px-4 py-2 rounded-lg hover:bg-secondary-600 transition-all">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span> হোয়াটসঅ্যাপ / WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>&copy; 2026 Template Bazar BD. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};
