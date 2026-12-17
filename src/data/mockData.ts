import { Character, Course, Plan } from '../types';

export const GAMING_IMAGE = '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg';
export const TECH_IMAGE = '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg';
export const ART_IMAGE = '/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg';

export const INITIAL_CHARACTERS: Omit<Character, 'id'>[] = [
  {
    title: 'شوالیه کهکشانی نئونی',
    style: 'cyberpunk',
    prompt: 'Neon cyber knight with glowing armor and blue laser sword, anime concept art',
    imageUrl: GAMING_IMAGE,
    author: 'آریا راد',
    downloads: 1420
  },
  {
    title: 'قهرمان انیمه‌ای سایبرپانک',
    style: 'anime',
    prompt: 'Cute energetic anime boy with pink hair and futuristic cyberpunk goggles',
    imageUrl: TECH_IMAGE,
    author: 'سارا تهرانی',
    downloads: 980
  },
  {
    title: 'جادوگر ارشد فانتزی',
    style: 'fantasy',
    prompt: 'Wise elf wizard holding a floating glowing orb of magic energy, digital painting',
    imageUrl: ART_IMAGE,
    author: 'دانیال مهدوی',
    downloads: 2150
  },
  {
    title: 'تکاور بازی‌های ویدیویی',
    style: 'game',
    prompt: 'Tactical futuristic soldier in sci-fi combat gear, 3D game render asset',
    imageUrl: GAMING_IMAGE,
    author: 'نیما کریمی',
    downloads: 870
  },
  {
    title: 'ربات جنگجو پیکسلی',
    style: 'pixel',
    prompt: 'Retro arcade style robot hero with neon visor and retro armor suit',
    imageUrl: TECH_IMAGE,
    author: 'باران رضایی',
    downloads: 650
  },
  {
    title: 'شاهزاده انیمه‌ای اژدهاسوار',
    style: 'anime',
    prompt: 'Epic anime warrior girl with dragon scale cape and glowing magical katana',
    imageUrl: ART_IMAGE,
    author: 'سروش لطفی',
    downloads: 3100
  }
];

export const INITIAL_COURSES: Omit<Course, 'id'>[] = [
  {
    title: 'صفر تا صد طراحی کاراکتر انیمه با هوش مصنوعی',
    category: 'graphics',
    level: 'مبتدی',
    instructor: 'استاد کیاوش راد',
    duration: '۴ ساعت و ۳۰ دقیقه',
    studentsCount: 1420,
    image: ART_IMAGE,
    description: 'یاد بگیرید چطور با ترکیب پرامپت‌نویسی هوش مصنوعی و تبلت گرافیکی، کاراکترهای انیمه‌ای خیره‌کننده خلق کنید.'
  },
  {
    title: 'ژست‌دهی پیشرفته کاراکترهای سه‌بعدی بازی',
    category: 'rigging',
    level: 'متوسط',
    instructor: 'سارا عظیمی',
    duration: '۶ ساعت',
    studentsCount: 890,
    image: GAMING_IMAGE,
    description: 'آموزش تخصصی ریگ‌بندی، استخوان‌گذاری و ایجاد ژست‌های اکشن برای قهرمانان بازی‌های ویدیویی.'
  },
  {
    title: 'انیمیشن‌سازی دوبعدی و موشن کاراکتر',
    category: 'animation',
    level: 'پیشرفته',
    instructor: 'آرمین شریفی',
    duration: '۸ ساعت',
    studentsCount: 650,
    image: TECH_IMAGE,
    description: 'تکنیک‌های حرفه‌ای روان‌سازی حرکات، راه رفتن و فن بیان کاراکتر در انیمیشن‌های کوتاه.'
  },
  {
    title: 'طراحی مفهومی (Concept Art) دنیای فانتزی',
    category: 'concept',
    level: 'متوسط',
    instructor: 'نگار فروتن',
    duration: '۵ ساعت',
    studentsCount: 1120,
    image: ART_IMAGE,
    description: 'خلق لباس، سلاح و جزئیات ظاهری کاراکترهای بازی‌های نقش‌آفرینی (RPG).'
  },
  {
    title: 'بهینه‌سازی و خروجی با پشت‌نما (Transparent) برای موتور بازی',
    category: 'graphics',
    level: 'مبتدی',
    instructor: 'کیاوش راد',
    duration: '۲ ساعت',
    studentsCount: 2300,
    image: GAMING_IMAGE,
    description: 'چگونه کاراکترهای ساخته شده را بدون پس‌زمینه برای بازی‌سازی در یونیتی و آنریل انجین خروجی بگیریم.'
  },
  {
    title: 'استفاده از هوش مصنوعی برای خلق پالت رنگ کاراکتر',
    category: 'concept',
    level: 'مبتدی',
    instructor: 'سارا عظیمی',
    duration: '۳ ساعت',
    studentsCount: 940,
    image: TECH_IMAGE,
    description: 'اصول هارمونی رنگ در طراحی لباس و تجهیزات کاراکترهای گیمینگ با کمک ابزارهای هوشمند.'
  }
];

export const PLANS: Plan[] = [
  {
    id: 'bronze',
    name: 'پلن برنز',
    price: 1000000,
    priceFormatted: '۱,۰۰۰,۰۰۰ تومان',
    features: [
      '۵۰ تولیت کاراکتر ماهانه با هوش مصنوعی',
      'دسترسی به استودیوی پایه انیمه و گیم',
      'خروجی با کیفیت استاندارد و پشت‌نمای شفاف',
      'دسترسی به ۳ دوره آموزشی مقدماتی'
    ]
  },
  {
    id: 'silver',
    name: 'پلن نقره‌ای',
    price: 2000000,
    priceFormatted: '۲,۰۰۰,۰۰۰ تومان',
    popular: true,
    features: [
      '۲۰۰ تولید کاراکتر ماهانه با هوش مصنوعی پیشرفته',
      'دسترسی کامل به استودیوی فانتزی و سایبرپانک',
      'خروجی کیفیت بالا (4K) و لایه‌باز',
      'دسترسی به تمامی دوره‌های آموزشی گرافیک و گیم',
      'پشتیبانی اختصاصی در تلگرام و واتساپ'
    ]
  },
  {
    id: 'gold',
    name: 'پلن طلایی',
    price: 2500000,
    priceFormatted: '۲,۵۰۰,۰۰۰ تومان',
    features: [
      'تولید نامحدود کاراکترهای اختصاصی گیم',
      'دسترسی به موتور ژست‌دهی سه‌بعدی و ریگ هوشمند',
      'خروجی انیمیشن کوتاه و فایل‌های سه‌بعدی FBX',
      'مربیگری خصوصی و رفع اشکال هفتگی',
      'تاییدیه ویژه طراح برتر در انجمن کاراکترینو'
    ]
  }
];
