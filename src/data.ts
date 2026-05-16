import { Category, ShoeModel } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'classic',
    name: 'كلاسيك',
    description: 'أحذية كلاسيكية للمناسبات والعمل بلمسة عصرية.',
    image: 'https://picsum.photos/seed/classic-shoes/800/600'
  },
  {
    id: 'casual',
    name: 'كاجوال',
    description: 'موديلات مريحة للاستخدام اليومي بأعلى جودة.',
    image: 'https://picsum.photos/seed/casual-shoes/800/600'
  },
  {
    id: 'sport',
    name: 'رياضي',
    description: 'تصميمات رياضية تجمع بين الأناقة والراحة.',
    image: 'https://picsum.photos/seed/sport-shoes/800/600'
  },
  {
    id: 'evening',
    name: 'سواريه',
    description: 'تألقي في سهراتك مع تشكيلة السواريه الفاخرة.',
    image: 'https://picsum.photos/seed/evening-shoes/800/600'
  }
];

export const MODELS: ShoeModel[] = [
  {
    id: 'm1',
    name: 'موديل أزاليا 2024',
    description: 'حذاء كلاسيك بفيونكة رقيقة، مريح جداً للمشي لفترات طويلة.',
    category: 'classic',
    colors: [
      { id: 'c1', name: 'أسود الملكي', hex: '#000000', image: 'https://picsum.photos/seed/black-shoe/600/600' },
      { id: 'c2', name: 'أوف وايت', hex: '#F5F5DC', image: 'https://picsum.photos/seed/beige-shoe/600/600' },
      { id: 'c3', name: 'نبيتي', hex: '#800000', image: 'https://picsum.photos/seed/maroon-shoe/600/600' }
    ]
  },
  {
    id: 'm2',
    name: 'كاجوال أكتيف',
    description: 'سنيكرز خفيف الوزن، مثالي للجامعة والعمل، نعل طري جداً.',
    category: 'casual',
    colors: [
      { id: 'c1', name: 'أبيض ناصع', hex: '#FFFFFF', image: 'https://picsum.photos/seed/white-sneaker/600/600' },
      { id: 'c2', name: 'رمادي', hex: '#808080', image: 'https://picsum.photos/seed/grey-sneaker/600/600' }
    ]
  },
  {
    id: 'm3',
    name: 'سولتير سواريه',
    description: 'هيلز لامع للمناسبات، كعب مريح وثبات عالي.',
    category: 'evening',
    colors: [
      { id: 'c1', name: 'فضي لامع', hex: '#C0C0C0', image: 'https://picsum.photos/seed/silver-heel/600/600' },
      { id: 'c2', name: 'ذهبي', hex: '#FFD700', image: 'https://picsum.photos/seed/gold-heel/600/600' }
    ]
  }
];
