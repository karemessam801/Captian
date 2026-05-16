import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, Plus } from 'lucide-react';
import { ShoeModel } from '../types';
import { ProductModal } from './ProductModal';

export function ProductCard({ model }: { model: ShoeModel }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-accent hover:shadow-xl transition-all duration-300 flex flex-col h-full"
      >
        <div className="aspect-square relative overflow-hidden bg-gray-50">
          <img
            src={model.colors[0].image}
            alt={model.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-white text-primary p-3 rounded-full hover:bg-accent hover:text-white transition-colors"
            >
              <Eye size={20} />
            </button>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-accent text-white p-3 rounded-full hover:bg-white hover:text-accent transition-colors shadow-lg"
            >
              <Plus size={20} />
            </button>
          </div>
          <div className="absolute top-3 right-3 flex gap-1">
            {model.colors.map(color => (
              <div 
                key={color.id} 
                className="w-3 h-3 rounded-full border border-white shadow-sm" 
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold text-primary">
            سيري (37-41)
          </div>
        </div>

        <div className="p-5 flex-1 flex flex-col">
          <div className="flex justify-between items-start gap-2 mb-2">
            <span className="text-[10px] uppercase font-bold text-accent tracking-widest">{model.category}</span>
          </div>
          <h3 className="font-bold text-lg mb-2 group-hover:text-gold transition-colors">{model.name}</h3>
          <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">{model.description}</p>
          
          <div className="mt-auto pt-4 flex items-center justify-between">
            <div className="text-xs text-gray-400">موديل رقم: {model.id}</div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="text-xs font-bold text-primary hover:text-accent flex items-center gap-1"
            >
              عرض التفاصيل
            </button>
          </div>
        </div>
      </motion.div>

      <ProductModal 
        model={model} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}
