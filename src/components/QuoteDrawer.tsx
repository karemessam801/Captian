import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, ChevronLeft, Trash2, X, Send } from 'lucide-react';
import { useQuote } from '../QuoteContext';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function QuoteDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { items, removeItem, updateQuantity, totalItems, clearCart } = useQuote();
  const [step, setStep] = useState<'cart' | 'checkout'>('cart');
  const [form, setForm] = useState({
    customerName: '',
    companyName: '',
    phone: '',
    email: '',
    city: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, items })
      });
      const data = await response.json();
      if (data.success) {
        setSuccess(data.message);
        clearCart();
      }
    } catch (err) {
      alert('خطأ في إرسال الطلب');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed left-0 top-0 h-full w-full max-w-md bg-white z-[60] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b flex justify-between items-center bg-primary text-white">
              <h2 className="text-xl font-bold">قائمة طلب الأسعار</h2>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {success ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                    <Send size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-green-600">شكراً لك!</h3>
                  <p className="text-gray-600">{success}</p>
                  <button 
                    onClick={onClose}
                    className="mt-6 px-8 py-3 bg-primary text-white rounded-lg font-bold"
                  >
                    الرجوع للمتجر
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
                  <ShoppingBag size={64} strokeWidth={1} />
                  <p>القائمة فارغة حالياً</p>
                </div>
              ) : step === 'cart' ? (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={`${item.modelId}-${item.colorId}`} className="flex gap-4 border-b pb-4">
                      <div className="flex-1">
                        <h4 className="font-bold">{item.modelName}</h4>
                        <p className="text-sm text-gray-500">اللون: {item.colorName}</p>
                        <p className="text-xs text-accent mt-1">المقاسات: (37 - 41)</p>
                        <div className="flex items-center gap-4 mt-3">
                          <div className="flex items-center border rounded-lg">
                            <button 
                              onClick={() => updateQuantity(item.modelId, item.colorId, Math.max(1, item.packs - 1))}
                              className="px-3 py-1 hover:bg-gray-100"
                            >-</button>
                            <span className="px-4 font-bold">{item.packs}</span>
                            <button 
                              onClick={() => updateQuantity(item.modelId, item.colorId, item.packs + 1)}
                              className="px-3 py-1 hover:bg-gray-100"
                            >+</button>
                          </div>
                          <span className="text-xs text-gray-400">سيري (طقم)</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => removeItem(item.modelId, item.colorId)}
                        className="text-red-400 hover:text-red-600 self-start p-2"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <form id="checkout-form" onSubmit={handleSubmit} className="space-y-4">
                  <button 
                    type="button"
                    onClick={() => setStep('cart')}
                    className="flex items-center text-sm text-accent mb-4 hover:underline"
                  >
                    <ChevronLeft size={16} /> العودة للقائمة
                  </button>
                  <div>
                    <label className="block text-sm font-bold mb-1">الاسم بالكامل *</label>
                    <input 
                      required
                      value={form.customerName}
                      onChange={e => setForm({...form, customerName: e.target.value})}
                      className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-accent outline-none" 
                      placeholder="أدخل اسمك"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1">اسم المحل / الشركة *</label>
                    <input 
                      required
                      value={form.companyName}
                      onChange={e => setForm({...form, companyName: e.target.value})}
                      className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-accent outline-none" 
                      placeholder="اسم النشاط التجاري"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1">رقم الموبايل *</label>
                    <input 
                      required
                      value={form.phone}
                      onChange={e => setForm({...form, phone: e.target.value})}
                      className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-accent outline-none" 
                      placeholder="رقم الواتساب للتواصل"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1">المدينة *</label>
                    <input 
                      required
                      value={form.city}
                      onChange={e => setForm({...form, city: e.target.value})}
                      className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-accent outline-none" 
                      placeholder="المحافظة / المدينة"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1">ملاحظات إضافية</label>
                    <textarea 
                      value={form.notes}
                      onChange={e => setForm({...form, notes: e.target.value})}
                      className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-accent outline-none h-24" 
                      placeholder="أي طلبات خاصة.."
                    />
                  </div>
                </form>
              )}
            </div>

            {!success && items.length > 0 && (
              <div className="p-6 border-t bg-gray-50">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-bold">إجمالي الأطقم (Siri):</span>
                  <span className="text-xl font-bold text-accent">{totalItems} طقم</span>
                </div>
                <button
                  type={step === 'checkout' ? 'submit' : 'button'}
                  form={step === 'checkout' ? 'checkout-form' : undefined}
                  onClick={() => step === 'cart' && setStep('checkout')}
                  disabled={loading}
                  className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-black transition-colors disabled:opacity-50"
                >
                  {loading ? 'جاري الإرسال...' : step === 'cart' ? 'طلب عرض السعر' : 'تأكيد الطلب'}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
