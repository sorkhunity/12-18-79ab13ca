import React, { useState, useEffect } from 'react';
import { Sparkles, Wand2, Download, RefreshCw, Layers, Check, Copy, AlertCircle, Eye } from 'lucide-react';
import { GAMING_IMAGE, TECH_IMAGE, ART_IMAGE, INITIAL_CHARACTERS } from '../data/mockData';
import { Character } from '../types';
import { db } from '../db';

interface AIStudioProps {
  user: any;
}

export const AIStudio: React.FC<AIStudioProps> = ({ user = {} }) => {
  const [style, setStyle] = useState<'anime' | 'game' | 'fantasy' | 'cyberpunk' | 'pixel'>('anime');
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [generatedTitle, setGeneratedTitle] = useState<string>('');
  const [characters, setCharacters] = useState<Character[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Load existing user characters or initial
  useEffect(() => {
    loadCharacters();
  }, []);

  const loadCharacters = async () => {
    try {
      const res = await db.query('characters', { order: { field: 'created_at', dir: 'desc' }, limit: 12 });
      if (res.rows && res.rows.length > 0) {
        setCharacters(res.rows as Character[]);
      } else {
        // Fallback to initial mock data if collection is empty
        setCharacters(INITIAL_CHARACTERS.map((c, i) => ({ ...c, id: `init-${i}` })));
      }
    } catch (e) {
      console.error(e);
      setCharacters(INITIAL_CHARACTERS.map((c, i) => ({ ...c, id: `init-${i}` })));
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setError('لطفاً توصیف متنی کاراکتر خود را وارد کنید.');
      return;
    }
    setError(null);
    setLoading(true);

    try {
      // Pick image based on style
      let img = GAMING_IMAGE;
      if (style === 'anime') img = ART_IMAGE;
      if (style === 'cyberpunk') img = TECH_IMAGE;
      if (style === 'fantasy') img = ART_IMAGE;

      const title = prompt.length > 30 ? prompt.substring(0, 30) + '...' : prompt;
      
      // Simulate AI latency
      await new Promise(r => setTimeout(r, 2000));

      const newChar = {
        title: title || 'کاراکتر جدید هوش مصنوعی',
        style,
        prompt,
        imageUrl: img,
        author: user ? user.name : 'کاربر مهمان',
        downloads: 1
      };

      // Save to db
      const created = await db.insert('characters', newChar);
      setGeneratedImage(img);
      setGeneratedTitle(title);
      setToast('کاراکتر شما با موفقیت در استودیو ساخته شد!');
      
      // Refresh list
      loadCharacters();
      setTimeout(() => setToast(null), 4000);
    } catch (err: any) {
      setError(err.message || 'خطا در ارتباط با هوش مصنوعی. لطفاً دوباره تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12" dir="rtl">
      {/* Header banner */}
      <div className="bg-gradient-to-r from-[#6C5CE7] to-[#5b4be2] text-white p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold">
            <Sparkles className="w-4 h-4" /> استودیو پیشرفته هوش مصنوعی کاراکترینو
          </div>
          <h1 className="text-3xl font-black">خلق جادویی کاراکتر بازی و انیمیشن</h1>
          <p className="text-white/80 text-sm max-w-xl">
            سبک مورد علاقه خود را انتخاب کنید، جزئیات لباس و چهره را بنویسید و در چند ثانیه کاراکتر حرفه‌ای با پشت‌نمای شفاف تحویل بگیرید.
          </p>
        </div>
        <div className="bg-white/10 p-4 rounded-2xl border border-white/20 text-center backdrop-blur-md">
          <div className="text-xs text-white/80">وضعیت اعتبار شما</div>
          <div className="text-2xl font-black mt-1">۴۸ / ۵۰ تولیت</div>
          <div className="text-[10px] text-white/70 mt-1">پلن فعال: استاندارد</div>
        </div>
      </div>

      {toast && (
        <div className="bg-emerald-500 text-white p-4 rounded-2xl shadow-lg flex items-center justify-between animate-bounce">
          <span className="font-bold">{toast}</span>
          <Check className="w-5 h-5" />
        </div>
      )}

      {error && (
        <div className="bg-red-500 text-white p-4 rounded-2xl shadow-lg flex items-center gap-2">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span className="font-bold">{error}</span>
        </div>
      )}

      {/* Generator Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm space-y-6">
          <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-[#6C5CE7]" /> تنظیمات پرامپت و سبک کاراکتر
          </h2>

          <form onSubmit={handleGenerate} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-neutral-700 mb-3">۱. انتخاب سبک هنری</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'anime', label: 'انیمه ژاپنی' },
                  { id: 'game', label: 'گیم سه‌بعدی' },
                  { id: 'cyberpunk', label: 'سایبرپانک' },
                  { id: 'fantasy', label: 'فانتزی حماسی' },
                  { id: 'pixel', label: 'پیکسلی رترو' },
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStyle(s.id as any)}
                    className={`py-3 px-4 rounded-2xl text-xs font-bold transition-all border ${
                      style === s.id
                        ? 'bg-[#6C5CE7] text-white border-[#6C5CE7] shadow-md shadow-[#6C5CE7]/30'
                        : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-neutral-700 mb-2">
                ۲. توصیف متنی کاراکتر (به فارسی یا انگلیسی)
              </label>
              <textarea
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="مثال: شوالیه جوان با زره نئونی آبی، شمشیر لیزری درخشان، موهای نقره‌ای و نگاه مصمم..."
                className="w-full rounded-2xl border border-neutral-300 p-4 text-sm text-neutral-900 focus:outline-none focus:border-[#6C5CE7] focus:ring-2 focus:ring-[#6C5CE7]/20"
              />
              <p className="text-xs text-neutral-500 mt-2">
                هرچه جزئیات بیشتری مثل رنگ لباس، سلاح یا حالت چهره را بنویسید، نتیجه جذاب‌تر خواهد شد.
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-[#6C5CE7] hover:bg-[#5b4be2] disabled:bg-neutral-300 text-white font-bold rounded-2xl shadow-lg shadow-[#6C5CE7]/30 transition-all flex items-center justify-center gap-2 text-base"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" /> در حال پردازش هوش مصنوعی و خلق کاراکتر...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" /> ساخت و تولید کاراکتر
                </>
              )}
            </button>
          </form>
        </div>

        {/* Live Preview / Generated Result */}
        <div className="lg:col-span-6 bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm space-y-6">
          <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2">
            <Eye className="w-5 h-5 text-[#FF7675]" /> نتیجه خروجی هوش مصنوعی
          </h2>

          {generatedImage ? (
            <div className="space-y-4">
              <div className="relative h-80 rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-200 group">
                <img src={generatedImage} alt={generatedTitle} className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 bg-[#FF7675] text-white text-xs px-3 py-1 rounded-full font-bold">
                  آماده دانلود
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="font-bold text-lg text-neutral-900">{generatedTitle}</h3>
                <p className="text-xs text-neutral-500">سبک: {style} | پشت‌نمای شفاف (Transparent)</p>
              </div>
              <div className="flex gap-4 pt-2">
                <button
                  onClick={() => alert('فایل با پشت‌نما و کیفیت کامل دانلود شد!')}
                  className="flex-1 py-3 bg-[#FF7675] hover:bg-[#ff6261] text-white font-bold rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <Download className="w-4 h-4" /> دانلود فایل لایه‌باز شفاف
                </button>
                <button
                  onClick={() => { setGeneratedImage(null); setPrompt(''); }}
                  className="py-3 px-6 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold rounded-2xl transition-all text-sm"
                >
                  ساخت جدید
                </button>
              </div>
            </div>
          ) : (
            <div className="h-80 border-2 border-dashed border-neutral-300 rounded-2xl flex flex-col items-center justify-center text-center p-6 space-y-4 bg-neutral-50">
              <div className="w-16 h-16 rounded-full bg-[#6C5CE7]/10 text-[#6C5CE7] flex items-center justify-center">
                <Wand2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-bold text-neutral-800 text-base">هنوز کاراکتری ساخته نشده است</h3>
                <p className="text-xs text-neutral-500 mt-1 max-w-sm">
                  فرم سمت چپ را پر کنید و روی دکمه ساخت کاراکتر کلیک کنید تا جادوی هوش مصنوعی را ببینید.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Community Gallery */}
      <div className="space-y-6 pt-6 border-t border-neutral-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-neutral-900">گالری زنده کاراکترهای ساخته شده</h2>
            <p className="text-xs text-neutral-500 mt-1">آخرین شاهکارهای خلق شده توسط نوجوانان در کاراکترینو</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {characters.map((char, index) => (
            <div key={char.id || index} className="bg-white rounded-3xl overflow-hidden border border-neutral-200 shadow-sm hover:shadow-md transition-all group">
              <div className="relative h-48 overflow-hidden bg-neutral-100">
                <img src={char.imageUrl} alt={char.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-2 right-2 bg-neutral-950/70 text-white text-[10px] px-2.5 py-0.5 rounded-full font-medium">
                  {char.style}
                </div>
              </div>
              <div className="p-4 space-y-2">
                <h3 className="font-bold text-sm text-neutral-900 line-clamp-1">{char.title}</h3>
                <p className="text-[11px] text-neutral-500 line-clamp-2">{char.prompt}</p>
                <div className="flex items-center justify-between pt-2 border-t border-neutral-100 text-[11px]">
                  <span className="text-neutral-600 font-medium">{char.author}</span>
                  <button 
                    onClick={() => alert(`دانلود کاراکتر "${char.title}" با موفقیت انجام شد.`)}
                    className="text-[#6C5CE7] hover:text-[#5b4be2] font-bold flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" /> دانلود
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
