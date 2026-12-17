import React from 'react';
import { Sparkles, Gamepad2, GraduationCap, ShieldCheck, Heart, ArrowRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#6C5CE7] text-white border-t border-[#6C5CE7]/30 pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white font-black text-xl shadow-inner">
                ک
              </div>
              <div>
                <span className="font-black text-lg tracking-tight block">کاراکترینو</span>
                <span className="text-xs text-white/80 block">Karakterinoo</span>
              </div>
            </div>
            <p className="text-sm text-white/90 leading-relaxed">
              پلتفرم ابری هوشمند برای تبدیل ایده‌های ذهنی نوجوانان علاقه‌مند به گرافیک و گیم به کاراکترهای حرفه‌ای و انیمیشن‌های خیره‌کننده.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs bg-white/20 text-white px-3 py-1 rounded-full font-medium">
                ویژه نوجوانان خلاق 🎮
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-bold text-base text-white border-b border-white/20 pb-2 inline-block">
              دسترسی سریع
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button 
                  onClick={() => { onNavigate?.('home'); window.scrollTo(0, 0); }}
                  className="text-white/80 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5" /> صفحه اصلی
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { onNavigate?.('ai-studio'); window.scrollTo(0, 0); }}
                  className="text-white/80 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5" /> استودیو هوش مصنوعی
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { onNavigate?.('learning'); window.scrollTo(0, 0); }}
                  className="text-white/80 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5" /> مسیر یادگیری دوره‌ها
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { onNavigate?.('pricing'); window.scrollTo(0, 0); }}
                  className="text-white/80 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5" /> تعرفه و پلن‌ها
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="font-bold text-base text-white border-b border-white/20 pb-2 inline-block">
              گروه‌های مخاطب
            </h3>
            <ul className="space-y-2.5 text-sm text-white/90">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-white"></span>
                <span>نوجوانان علاقه‌مند به گرافیک و خلق آواتار</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-white"></span>
                <span>گیمرهای حرفه‌ای و طراحان بازی</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-white"></span>
                <span>انیماتورهای نوجوان مبتدی تا پیشرفته</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-white"></span>
                <span>علاقه‌مندان به هوش مصنوعی و پرامپت‌نویسی</span>
              </li>
            </ul>
          </div>

          {/* Support & Contact */}
          <div className="space-y-4">
            <h3 className="font-bold text-base text-white border-b border-white/20 pb-2 inline-block">
              پشتیبانی و ارتباط
            </h3>
            <p className="text-sm text-white/90">
              سوالی دارید یا در ساخت کاراکتر به مشکل خورده‌اید؟ پشتیبانی کاراکترینو همواره در کنار شماست.
            </p>
            <div className="p-3 bg-white/10 rounded-xl border border-white/20 space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <ShieldCheck className="w-4 h-4 text-white" />
                <span>گارانتی بازگشت وجه تا ۷ روز</span>
              </div>
              <div className="text-xs text-white/80">
                پشتیبانی آنلاین: روزهای هفته ۹ الی ۲۱
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/80">
          <p>© ۱۴۰۳ - تمامی حقوق محفوظ است برای کاراکترینو (Karakterinoo).</p>
          <p className="flex items-center gap-1 mt-3 md:mt-0">
            ساخته شده با <Heart className="w-3.5 h-3.5 text-red-300 fill-red-300" /> برای نوجوانان خلاق ایران
          </p>
        </div>
      </div>
    </footer>
  );
};
