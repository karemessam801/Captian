import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Menu, Phone, MapPin, Search, ChevronDown, Facebook, Instagram, Twitter } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import { MODELS, CATEGORIES } from './data';
import { ProductCard } from './components/ProductCard';
import { QuoteDrawer } from './components/QuoteDrawer';
import { useQuote, QuoteProvider } from './QuoteContext';
import { StructuredData } from './components/StructuredData';

function AppContent() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const { totalItems } = useQuote();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredModels = selectedCategory === 'all' 
    ? MODELS 
    : MODELS.filter(m => m.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <StructuredData />
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-8">
            <h1 className={`text-2xl font-bold tracking-tighter ${isScrolled ? 'text-primary' : 'text-white'}`}>
              الذهبية <span className="text-accent">للأحذية</span>
            </h1>
            <div className="hidden md:flex gap-6">
              {['الرئيسية', 'الأقسام', 'عن المصنع', 'تواصل معنا'].map(item => (
                <a 
                  key={item} 
                  href="#" 
                  className={`text-sm font-medium hover:text-accent transition-colors ${
                    isScrolled ? 'text-primary' : 'text-white'
                  }`}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className={`${isScrolled ? 'text-primary' : 'text-white'} hover:text-accent transition-colors`}>
              <Search size={20} />
            </button>
            <button 
              onClick={() => setIsQuoteOpen(true)}
              className="relative bg-accent text-white p-3 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold border-2 border-white">
                  {totalItems}
                </span>
              )}
            </button>
            <button className={`md:hidden ${isScrolled ? 'text-primary' : 'text-white'}`}>
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center text-white overflow-hidden luxury-gradient">
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src="https://picsum.photos/seed/shoe-factory/1920/1080?blur=5" 
            className="w-full h-full object-cover"
            alt="Shoe Factory"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent font-bold tracking-[0.3em] uppercase text-sm mb-4 block"
          >
            نصنع الأناقة في مصر
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[30px] font-sans font-bold mb-6 leading-[1.2]"
          >
            وجهتك الأولى لتجارة <br />
            الأحذية الحريمي الراقية
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            نعرض أحدث موديلاتنا لتجار الجملة والمحلات في جميع أنحاء مصر. جودة تصدير وتصميمات عصرية تناسب كل الأذواق.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button 
              onClick={() => {
                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-accent text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-accent transition-all shadow-xl"
            >
              تصفح الكتالوج
            </button>
            <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all">
              تصفح الأقسام
            </button>
          </motion.div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center gap-2">
           <span className="text-[10px] font-bold text-white/50 uppercase tracking-widest">تصفح للأسفل</span>
           <ChevronDown className="text-white/50" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'موديل جديد سنوياً', value: '+500' },
            { label: 'عميل تاجر', value: '+200' },
            { label: 'محافظة نغطيها', value: '27' },
            { label: 'سنة خبرة', value: '15' }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
              <div className="text-xs text-gray-400 font-bold uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Catalog Section */}
      <main id="catalog" className="flex-1 max-w-7xl mx-auto w-full px-6 py-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div>
            <h2 className="text-4xl font-bold mb-4">أحدث المجموعات</h2>
            <p className="text-gray-500 max-w-md">استكشف المجموعات الجديدة واحصل على عرض سعر لمتجرك الآن. كل موديل متوفر بسيري 5 مقاسات (37-41).</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            <button 
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                selectedCategory === 'all' ? 'bg-primary text-white shadow-lg' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              الكل
            </button>
            {CATEGORIES.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                  selectedCategory === cat.id ? 'bg-primary text-white shadow-lg' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredModels.map(model => (
            <ProductCard key={model.id} model={model} />
          ))}
        </div>
      </main>

      {/* About Section (B2B Focus) */}
      <section className="bg-gray-900 text-white py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 relative">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-accent/20 blur-3xl rounded-full" />
            <div className="relative z-10 space-y-6">
              <span className="text-accent font-bold text-sm tracking-widest uppercase">لماذا تختار مصنعنا؟</span>
              <h2 className="text-4xl font-bold">شريكك الموثوق في عالم <br /> جملة الأحذية</h2>
              <div className="space-y-4 pt-4">
                {[
                  { title: 'جودة تصنيع فائقة', desc: 'نستخدم أفضل الخامات الإيطالية والمحلية لضمان راحة العميل.' },
                  { title: 'أسعار مصنع تنافسية', desc: 'نوفر لك هامش ربح ممتاز لمحلك من خلال البيع المباشر من المصنع.' },
                  { title: 'تحديث مستمر للموديلات', desc: 'موديلات جديدة أسبوعياً تواكب أحدث صيحات الموضة العالمية.' },
                  { title: 'شحن لجميع المحافظات', desc: 'نتعاقد مع كبرى شركات الشحن لتوصيل طلبك في أسرع وقت.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 bg-white/5 rounded-xl flex flex-col items-center justify-center font-bold text-accent border border-white/10 shrink-0">
                      0{i+1}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-sm text-white/50 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex-1">
             <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/factory-line/800/1000" 
                  alt="Factory Line"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 luxury-gradient opacity-20" />
             </div>
          </div>
        </div>
      </section>

      {/* Contact & Map Section (GEO Focus) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">تواصل معنا</h2>
            <p className="text-gray-500">نرحب بزيارتكم في مصنعنا وصالة العرض الخاصة بنا</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="bg-gray-50 p-8 rounded-3xl flex gap-6">
                <div className="bg-accent text-white p-4 rounded-2xl h-fit">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-2">العنوان</h4>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    المنطقة الصناعية، العبور، القاهرة <br />
                    صالة عرض موديلات 2024
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 p-8 rounded-3xl flex gap-6">
                <div className="bg-accent text-white p-4 rounded-2xl h-fit">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-2">اتصل بنا</h4>
                  <p className="text-gray-600 leading-relaxed text-lg underline font-bold">
                    01234567890 <br />
                    01234567891
                  </p>
                  <p className="text-sm text-gray-400 mt-2">متاح واتساب للاستفسارات السريعة</p>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                {[Facebook, Instagram, Twitter].map((Icon, i) => (
                  <button key={i} className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center hover:bg-accent transition-colors">
                    <Icon size={20} />
                  </button>
                ))}
              </div>
            </div>

            <div className="h-[450px] bg-gray-200 rounded-3xl overflow-hidden shadow-inner relative group">
               {/* Placeholder for Map */}
               <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 p-8 text-center bg-gray-100">
                  <MapPin size={64} strokeWidth={1} className="mb-4" />
                  <p className="text-lg font-bold">خريطة الموقع</p>
                  <p className="text-sm">هنا يتم عرض خريطة المصنع لمساعدة التجار في الوصول إلينا</p>
               </div>
               <div className="absolute bottom-6 left-6 right-6 bg-white p-4 rounded-2xl shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform">
                  <div className="flex items-center justify-between">
                     <div>
                        <div className="text-xs font-bold text-accent uppercase">الموقع الجغرافي</div>
                        <div className="font-bold">مصنع الذهبية للأحذية</div>
                     </div>
                     <button className="bg-primary text-white px-4 py-2 rounded-lg text-xs font-bold">فتح في الخريطة</button>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tighter">
              الذهبية <span className="text-accent">للأحذية</span>
            </h1>
            <p className="text-white/40 text-xs mt-2">© 2024 جميع الحقوق محفوظة لمصنع الذهبية.</p>
          </div>
          <div className="flex gap-8 text-sm text-white/60">
            <a href="#" className="hover:text-accent transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-accent transition-colors">شروط الاستخدام</a>
            <a href="#" className="hover:text-accent transition-colors">الأسئلة الشائعة</a>
          </div>
          <div className="text-xs text-white/40 text-center md:text-left">
            صنع بكل حب في مصر 🇪🇬
          </div>
        </div>
      </footer>

      <QuoteDrawer isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <QuoteProvider>
      <AppContent />
      <Analytics />
    </QuoteProvider>
  );
}
