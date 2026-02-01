
import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { TRANSLATIONS, MOCK_TEMPLATES, MOCK_CATEGORIES } from '../constants';
import { TemplateCard } from '../components/TemplateCard';
import { ArrowRight, CheckCircle, Smartphone, Zap, Clock, Settings, Truck } from 'lucide-react';

export const Home: React.FC = () => {
  const { lang } = useAppContext();
  const t = TRANSLATIONS[lang];

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none -z-10">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/10 blur-[100px] rounded-full"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary-500/10 blur-[100px] rounded-full"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center">
          <div className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wide text-primary-600 uppercase bg-primary-50 rounded-full">
            Marketplace for Bangladesh
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-8 text-gray-900 leading-tight">
            {t.heroTitle}
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            {t.heroSub}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/templates" className="px-8 py-4 bg-primary-500 text-white rounded-xl font-bold text-lg shadow-xl shadow-primary-500/20 hover:bg-primary-600 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
              {t.browseTemplates} <ArrowRight size={20} />
            </Link>
            <Link to="/categories" className="px-8 py-4 bg-white text-gray-900 border border-gray-200 rounded-xl font-bold text-lg hover:bg-gray-50 hover:-translate-y-1 transition-all flex items-center justify-center">
              {t.viewCategories}
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">{t.categories}</h2>
            <div className="w-20 h-1.5 bg-primary-500 rounded-full"></div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_CATEGORIES.map(cat => (
            <Link 
              to={`/category/${cat.slug}`} 
              key={cat.id} 
              className="category-card p-8 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all group"
            >
              <div className="text-4xl mb-6 transform group-hover:scale-125 transition-transform duration-300">{cat.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">{cat.name[lang]}</h3>
              <p className="text-gray-500 text-sm mb-4">{cat.templateCount}+ {t.templates}</p>
              <div className="flex items-center gap-2 text-primary-500 font-bold group-hover:gap-4 transition-all">
                {lang === 'bn' ? 'দেখুন' : 'View'} <ArrowRight size={16} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Templates */}
      <section className="bg-gray-50 py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 text-center md:text-left">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold mb-4 text-gray-900">{t.popularTemplates}</h2>
              <p className="text-gray-600">{lang === 'bn' ? 'আমাদের সেরা এবং জনপ্রিয় টেম্পলেটগুলো দেখে নিন' : 'Check out our best and most popular templates'}</p>
            </div>
            <Link to="/templates" className="text-primary-500 font-bold flex items-center gap-2 hover:gap-4 transition-all">
              {lang === 'bn' ? 'সবগুলো দেখুন' : 'View All'} <ArrowRight size={20} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_TEMPLATES.map(item => (
              <TemplateCard key={item.id} template={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">{t.whyChooseUs}</h2>
          <div className="w-20 h-1.5 bg-primary-500 rounded-full mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {[
            { icon: <Smartphone />, title: t.responsiveDesign },
            { icon: <Clock />, title: t.lifetimeUpdates },
            { icon: <Zap />, title: t.support247 },
            { icon: <Settings />, title: t.easyCustomization },
            { icon: <Truck />, title: t.instantDelivery }
          ].map((feature, i) => (
            <div key={i} className="flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-gray-50 shadow-sm">
              <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-500 mb-6">
                {React.cloneElement(feature.icon as React.ReactElement, { size: 32 })}
              </div>
              <h4 className="font-bold text-gray-900 leading-tight">{feature.title}</h4>
              <CheckCircle size={16} className="mt-4 text-secondary-500" />
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4">
        <div className="bg-primary-500 rounded-3xl p-12 text-white text-center relative overflow-hidden shadow-2xl shadow-primary-500/20">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 -translate-x-1/2 -translate-y-1/2 rounded-full"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 translate-x-1/2 translate-y-1/2 rounded-full"></div>
          
          <h2 className="text-4xl font-extrabold mb-6 relative z-10">{t.startProject}</h2>
          <p className="text-xl text-primary-100 mb-10 max-w-xl mx-auto relative z-10">
            {lang === 'bn' ? 'আপনার অনলাইন যাত্রা শুরু করার জন্য এটাই উপযুক্ত সময়।' : 'This is the perfect time to start your online journey.'}
          </p>
          <Link to="/templates" className="inline-flex items-center gap-2 bg-white text-primary-600 px-8 py-4 rounded-xl font-extrabold text-lg hover:bg-primary-50 transition-all relative z-10">
            {t.browseTemplates} <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};
