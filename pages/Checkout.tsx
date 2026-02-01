
import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { TRANSLATIONS, MOCK_TEMPLATES } from '../constants';
import { MessageSquare, Ticket, ShoppingBag, ArrowLeft } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { lang } = useAppContext();
  const [searchParams] = useSearchParams();
  const templateId = searchParams.get('id');
  const template = MOCK_TEMPLATES.find(t => t.id === templateId) || MOCK_TEMPLATES[0];
  const t = TRANSLATIONS[lang];

  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const applyCoupon = () => {
    if (couponCode.toUpperCase() === 'NEW20') {
      setDiscount(Math.floor(template.price * 0.2));
    } else {
      alert(lang === 'bn' ? 'ভুল কুপন কোড' : 'Invalid coupon code');
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <Link to="/templates" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary-500 mb-8 font-medium">
        <ArrowLeft size={18} /> {lang === 'bn' ? 'পেছনে যান' : 'Go Back'}
      </Link>
      
      <h1 className="text-3xl font-extrabold mb-12 text-gray-900 flex items-center gap-3">
        <ShoppingBag className="text-primary-500" /> {t.checkout}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Left Column: Summary */}
        <div className="lg:col-span-3 space-y-8">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
               {lang === 'bn' ? 'প্রোডাক্ট সামারি' : 'Product Summary'}
            </h2>
            <div className="flex gap-6">
              <img src={template.images[0]} alt="" className="w-24 h-24 object-cover rounded-xl" />
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-1">{template.name[lang]}</h3>
                <p className="text-gray-500 text-sm mb-2">{template.category}</p>
                <p className="price text-xl font-extrabold text-primary-500">৳{template.price}</p>
              </div>
            </div>
          </div>

          <div className="coupon-section bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <label className="block text-gray-700 font-bold mb-4">{t.haveCoupon}</label>
            <div className="flex gap-3">
              <input 
                type="text" 
                placeholder={t.couponInput}
                className="flex-grow px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
              <button 
                onClick={applyCoupon}
                className="px-6 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-all flex items-center gap-2"
              >
                <Ticket size={18} /> {t.applyCoupon}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Pricing & Payment */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold mb-6">{lang === 'bn' ? 'হিসাব বিবরন' : 'Price Details'}</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-600">
                <span>{t.price}</span>
                <span className="price">৳{template.price}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-secondary-500 font-bold">
                  <span>{lang === 'bn' ? 'ছাড়' : 'Discount'}</span>
                  <span className="price">- ৳{discount}</span>
                </div>
              )}
              <div className="border-t border-gray-100 pt-4 flex justify-between text-gray-900">
                <span className="text-lg font-bold">{t.total}</span>
                <span className="text-2xl font-extrabold text-primary-500">৳{template.price - discount}</span>
              </div>
            </div>

            <div className="whatsapp-cta-block bg-secondary-500 rounded-2xl p-6 text-white mb-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageSquare size={16} />
                </div>
                <h3 className="font-bold">{lang === 'bn' ? 'অর্ডার সম্পন্ন করার আগে' : 'Before completing order'}</h3>
              </div>
              <p className="text-secondary-50 text-sm mb-6 leading-relaxed">
                {lang === 'bn' ? 'আমাদের সাথে হোয়াটসঅ্যাপে যোগাযোগ করুন এবং নিশ্চিত করুন' : 'Contact us on WhatsApp and confirm your order details.'}
              </p>
              <a 
                href="https://wa.me/8801764471819" 
                target="_blank" 
                className="w-full py-4 bg-white text-secondary-600 font-extrabold rounded-xl hover:bg-gray-100 transition-all flex items-center justify-center gap-2 shadow-lg shadow-black/10"
              >
                <MessageSquare size={20} /> {t.contactOnWhatsApp}
              </a>
            </div>

            <button className="w-full py-5 bg-gray-900 text-white font-extrabold text-lg rounded-2xl hover:bg-gray-800 transition-all flex items-center justify-center gap-2 shadow-xl shadow-gray-900/10">
              {t.confirmOrder}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
