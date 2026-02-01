
import React from 'react';
import { Link } from 'react-router-dom';
import { Template } from '../types';
import { useAppContext } from '../context/AppContext';
import { ShoppingCart, Eye } from 'lucide-react';

export const TemplateCard: React.FC<{ template: Template }> = ({ template }) => {
  const { lang } = useAppContext();
  
  return (
    <div className="template-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
      <div className="card-image-slider relative h-56 overflow-hidden">
        <img 
          src={template.images[0]} 
          alt={template.name[lang]} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-primary-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          {template.category}
        </div>
      </div>
      
      <div className="card-content p-6">
        <h3 className="template-name text-lg font-bold mb-2 text-gray-900 line-clamp-1">
          {template.name[lang]}
        </h3>
        <p className="template-desc text-gray-500 text-sm mb-6 line-clamp-2">
          {template.description[lang]}
        </p>
        
        <div className="card-footer flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <span className="price text-xl font-bold text-gray-900">
            <span className="text-gray-400 mr-1 font-normal">৳</span>{template.price.toLocaleString()}
          </span>
          
          <div className="card-actions flex gap-2">
            <Link 
              to={`/checkout?id=${template.id}`}
              className="btn-primary p-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-all flex items-center justify-center"
              title={lang === 'bn' ? 'এখনই কিনুন' : 'Buy Now'}
            >
              <ShoppingCart size={18} />
            </Link>
            <a 
              href={template.demoUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-secondary p-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all flex items-center justify-center"
              title={lang === 'bn' ? 'ডেমো দেখুন' : 'View Demo'}
            >
              <Eye size={18} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
