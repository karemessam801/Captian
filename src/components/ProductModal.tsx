import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Check } from 'lucide-react';
import { ShoeModel, ProductColor } from '../types';
import { useQuote } from '../QuoteContext';

export function ProductModal({ model, isOpen, onClose }: { model: ShoeModel; isOpen: boolean; onClose: () => void }) {
  const [selectedColor, setSelectedColor] = useState<ProductColor>(model.colors[0]);
  const [packs, setPacks] = useState(1);
  const { addItem } = useQuote();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem({
      modelId: model.id,
      modelName: model.name,
      colorId: selectedColor.id,
      colorName: selectedColor.name,
      packs: packs
    });
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row relative z-10"
          >
            <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-white/50 hover:bg-white rounded-full z-20">
              <X size={24} />
            </button>

            <div className="flex-1 bg-gray-100 flex items-center justify-center overflow-hidden h-64 md:h-auto">
              <motion.img
                key={selectedColor.id}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                src={selectedColor.image}
                alt={model.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8 flex-1 flex flex-col overflow-y-auto">
              <div>
                <span className="text-xs uppercase tracking-widest text-accent font-bold">{model.category}</span>
                <h2 className="text-3xl font-bold mt-2">{model.name}</h2>
                <p className="text-gray-500 mt-4 leading-relaxed">{model.description}</p>
              </div>

              <div className="mt-8">
                <h4 className="font-bold mb-3">اختر اللون: {selectedColor.name}</h4>
                <div className="flex gap-3">
                  {model.colors.map((color) => (
                    <button
                      key={color.id}
                      onClick={() => setSelectedColor(color)}
                      className={`w-10 h-10 rounded-full border-2 p-0.5 transition-all ${
                        selectedColor.id === color.id ? 'border-accent scale-110' : 'border-transparent opacity-60'
                      }`}
                    >
                      <div className="w-full h-full rounded-full" style={{ backgroundColor: color.hex }} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 bg-gray-50 p-4 rounded-xl border border-dashed border-gray-300">
                <h4 className="font-bold text-sm mb-2 text-primary">تفاصيل السيري (Pack Details)</h4>
                <div className="grid grid-cols-5 gap-2 text-center text-xs">
                  {[37, 38, 39, 40, 41].map(size => (
                    <div key={size} className="bg-white border rounded p-2">
                      <div className="text-gray-400 mb-1">مقاس</div>
                      <div className="font-bold">{size}</div>
                    </div>
                  ))}
                </div>
                <p className="text-[10px] text-gray-500 mt-2">* يتكون السيري من 5 قطع (قطعة لكل مقاس)</p>
              </div>

              <div className="mt-auto pt-8">
                <div className="flex items-center gap-6 mb-6">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold">الكمية (بالأطقم)</span>
                    <div className="flex items-center border-2 rounded-xl mt-1">
                      <button 
                        onClick={() => setPacks(Math.max(1, packs - 1))}
                        className="px-4 py-2 hover:bg-gray-100 font-bold"
                      >-</button>
                      <span className="px-6 font-bold text-lg">{packs}</span>
                      <button 
                        onClick={() => setPacks(packs + 1)}
                        className="px-4 py-2 hover:bg-gray-100 font-bold"
                      >+</button>
                    </div>
                  </div>
                  <div className="flex-1">
                    <span className="text-sm font-bold">إجمالي القطع</span>
                    <div className="text-2xl font-bold mt-1 text-accent">{packs * 5} حذاء</div>
                  </div>
                </div>

                <button
                  onClick={handleAdd}
                  disabled={added}
                  className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
                    added ? 'bg-green-500 text-white' : 'bg-primary text-white hover:bg-black'
                  }`}
                >
                  {added ? (
                    <><Check size={24} /> تمت الإضافة للقائمة</>
                  ) : (
                    <><ShoppingBag size={24} /> إضافة لطلب السعر</>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
