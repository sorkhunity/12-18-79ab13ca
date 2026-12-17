import React from 'react';
import { Sparkles, Gamepad2, GraduationCap, ShieldCheck, Download, ArrowRight, Star, Wand2, Users, CheckCircle } from 'lucide-react';
import { INITIAL_CHARACTERS, INITIAL_COURSES, GAMING_IMAGE } from '../data/mockData';

interface HomeProps {
  onNavigate: (tab: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 pb-20" dir="rtl">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#6C5CE7]/10 via-[#F8F9FA] to-[#F8F9FA] pt-12 pb-20 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left/Right Text Content */}
            <div className="lg:col-span-7 space-y-6 text-right">
              <div className="inline-flex items-center gap-2 bg-[#6C5CE7]/10 text-[#6C5CE7] px-4 py-2 rounded-full text-xs font-bold border border-[#6C5CE7]/20">
                <Sparkles className="w-4 h-4" /> نسل جدید خلق کاراکتر با هوش مصنوعی اختصاصی نوجوانان
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-neutral-900 leading-tight">
                ایده‌های ذهنی‌ات را به <span className="text-[#6C5CE7] underline decoration-[#FF7675] decoration-wavy">کاراکتر بازی</span> تبدیل کن!
              </h1>
              <p className="text-lg text-neutral-600 leading-relaxed max-w-2xl">
                پلتفرم ابری <strong className="text-neutral-900">کاراکترینو (Karakterinoo)</strong> مخصوص نوجوانان علاقه‌مند به گرافیک و گیم است. بدون نیاز به ابزارهای پیچیده سنتی، آواتار رویایی، شوالیه نئونی یا قهرمان انیمه‌ای خود را بسازید.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() => { onNavigate?.('ai-studio'); window.scrollTo(0, 0); }}
                  className="px-8 py-4 bg-[#6C5CE7] text-white hover:bg-[#5b4be2] font-bold rounded-2xl shadow-lg shadow-[#6C5CE7]/30 transition-all flex items-center gap-3 text-base"
                >
                  <Wand2 className="w-5 h-5" /> شروع ساخت در استودیو هوش مصنوعی
                </button>
                <button
                  onClick={() => { onNavigate?.('learning'); window.scrollTo(0, 0); }}
                  className="px-6 py-4 bg-white text-neutral-800 hover:bg-neutral-100 font-bold rounded-2xl border border-neutral-300 shadow-sm transition-all flex items-center gap-2 text-base"
                >
                  <GraduationCap className="w-5 h-5 text-[#FF7675]" /> مشاهده دوره‌های آموزشی
                </button>
              </div>

              {/* Stats badges */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-neutral-200">
                <div>
                  <div className="text-2xl font-black text-[#6C5CE7]">۵۰,۰۰۰+</div>
                  <div className="text-xs text-neutral-500 font-medium mt-1">کاراکتر ساخته شده</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-[#FF7675]">۱۵,۰۰۰</div>
                  <div className="text-xs text-neutral-500 font-medium mt-1">نوجوان فعال</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-neutral-900">۱۰۰٪</div>
                  <div className="text-xs text-neutral-500 font-medium mt-1">خروجی بدون پس‌زمینه</div>
                </div>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-2 bg-gradient-to-r from-[#6C5CE7] to-[#FF7675] rounded-3xl blur-xl opacity-30 animate-pulse"></div>
                <div className="relative bg-white p-3 rounded-3xl shadow-2xl border border-neutral-200">
                  <div className="relative h-96 rounded-2xl overflow-hidden group">
                    <img 
                      src={GAMING_IMAGE} 
                      alt="کاراکتر گیمینگ کاراکترینو" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent flex flex-col justify-end p-6">
                      <span className="bg-[#FF7675] text-white text-xs px-3 py-1 rounded-full font-bold w-max mb-2">
                        سبک سایبرپانک و گیم
                      </span>
                      <h3 className="text-white text-xl font-bold">شوالیه کهکشانی نئونی</h3>
                      <p className="text-white/80 text-xs mt-1">ساخته شده توسط آریا راد در استودیوی کاراکترینو</p>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between text-xs text-neutral-600">
                    <span className="flex items-center gap-1 font-medium">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" /> امتیاز ۴.۹ از ۵ (۲,۳۰۰ رای)
                    </span>
                    <span className="bg-[#6C5CE7]/10 text-[#6C5CE7] px-3 py-1 rounded-lg font-bold">
                      آماده دانلود شفاف
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold bg-[#FF7675]/10 text-[#FF7675] px-3 py-1 rounded-full uppercase tracking-wider">
            چرا کاراکترینو؟
          </span>
          <h2 className="text-3xl font-black text-neutral-900">
            ابزاری بی‌نظیر برای خلق رویای نوجوانان
          </h2>
          <p className="text-neutral-600 text-sm">
            ما پیچیدگی نرم‌افزارهای سنگین سه بعدی را حذف کرده‌ایم تا به راحتی ایده‌هایتان را زنده کنید.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#6C5CE7]/10 text-[#6C5CE7] flex items-center justify-center font-bold text-2xl">
              ✨
            </div>
            <h3 className="text-xl font-bold text-neutral-900">هوش مصنوعی تخصصی</h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              با وارد کردن چند کلمه ساده، مدل هوش مصنوعی ما دقیقاً کاراکتر دلخواه شما را در سبک‌های انیمه، گیم و فانتزی خلق می‌کند.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#FF7675]/10 text-[#FF7675] flex items-center justify-center font-bold text-2xl">
              🎮
            </div>
            <h3 className="text-xl font-bold text-neutral-900">مناسب بازی و انیمیشن</h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              تمامی خروجی‌ها با فرمت لایه‌باز و با پشت‌نمای شفاف (Transparent) آماده استفاده مستقیم در یونیتی، آنریل انجین یا استوری‌برد هستند.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#6C5CE7]/10 text-[#6C5CE7] flex items-center justify-center font-bold text-2xl">
              🎓
            </div>
            <h3 className="text-xl font-bold text-neutral-900">مسیر یادگیری گام‌به‌گام</h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              در کنار هوش مصنوعی، دوره‌های آموزشی اختصاصی طراحی گرافیک، ریگ‌بندی و انیمیشن‌سازی را زیر نظر اساتید حرفه‌ای بگذرانید.
            </p>
          </div>
        </div>
      </section>

      {/* Popular Characters Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold text-[#6C5CE7] bg-[#6C5CE7]/10 px-3 py-1 rounded-full">گالری آثار برتر</span>
            <h2 className="text-3xl font-black text-neutral-900 mt-2">کاراکترهای محبوب خلق شده توسط کاربران</h2>
          </div>
          <button
            onClick={() => { onNavigate?.('ai-studio'); window.scrollTo(0, 0); }}
            className="text-sm font-bold text-[#6C5CE7] hover:text-[#5b4be2] flex items-center gap-1.5 self-start sm:self-auto"
          >
            مشاهده همه در استودیو <ArrowRight className="w-4 h-4 rotate-180" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INITIAL_CHARACTERS.slice(0, 3).map((char, index) => (
            <div key={index} className="bg-white rounded-3xl overflow-hidden border border-neutral-200 shadow-sm hover:shadow-lg transition-all group">
              <div className="relative h-64 overflow-hidden bg-neutral-100">
                <img 
                  src={char.imageUrl} 
                  alt={char.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-neutral-950/70 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full font-medium">
                  {char.style === 'anime' ? 'انیمه' : char.style === 'cyberpunk' ? 'سایبرپانک' : 'فانتزی'}
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-bold text-lg text-neutral-900">{char.title}</h3>
                  <p className="text-xs text-neutral-500 mt-1 line-clamp-1">{char.prompt}</p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-neutral-100 text-xs">
                  <span className="text-neutral-600 font-medium">طراح: {char.author}</span>
                  <span className="text-[#6C5CE7] font-bold flex items-center gap-1">
                    <Download className="w-3.5 h-3.5" /> {char.downloads} دانلود
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#6C5CE7] to-[#5b4be2] rounded-3xl p-8 lg:p-12 text-white relative overflow-hidden shadow-xl">
          <div className="absolute -left-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
          <div className="relative z-10 max-w-2xl space-y-6">
            <span className="bg-[#FF7675] text-white text-xs px-3 py-1 rounded-full font-bold">
              آکادمی کاراکترینو
            </span>
            <h2 className="text-3xl lg:text-4xl font-black">
              از یک ایده ساده تا متخصص طراحی کاراکتر بازی شو!
            </h2>
            <p className="text-white/90 text-sm leading-relaxed">
              دوره‌های صفر تا صد طراحی گرافیک، ریگ‌بندی و انیمیشن‌سازی با مدرک معتبر داخلی و پشتیبانی مستقیم اساتید.
            </p>
            <button
              onClick={() => { onNavigate?.('learning'); window.scrollTo(0, 0); }}
              className="px-8 py-3.5 bg-white text-[#6C5CE7] hover:bg-neutral-100 font-bold rounded-2xl shadow-md transition-all inline-flex items-center gap-2"
            >
              <GraduationCap className="w-5 h-5" /> مشاهده دوره‌های آموزشی
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
