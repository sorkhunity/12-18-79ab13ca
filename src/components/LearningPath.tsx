import React, { useState, useEffect } from 'react';
import { Course } from '../types';
import { INITIAL_COURSES, GAMING_IMAGE, ART_IMAGE, TECH_IMAGE } from '../data/mockData';
import { BookOpen, Search, Filter, Play, CheckCircle2, Clock, Users, Award, Sparkles } from 'lucide-react';

interface LearningPathProps {
  onNavigateTab?: (tab: string) => void;
}

export function LearningPath({ onNavigateTab }: LearningPathProps) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>([]);
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchCourses = async () => {
      setLoading(true);
      try {
        if (typeof db !== 'undefined' && db.query) {
          const res = await db.query('courses', { order: { field: 'created_at', dir: 'desc' } });
          if (isMounted) {
            if (res && res.rows && res.rows.length > 0) {
              setCourses(res.rows);
            } else {
              // Seed initial courses if empty
              for (const c of INITIAL_COURSES) {
                await db.insert('courses', c).catch(() => {});
              }
              const fresh = await db.query('courses', { order: { field: 'created_at', dir: 'desc' } });
              setCourses(fresh.rows.length > 0 ? fresh.rows : INITIAL_COURSES.map((item, idx) => ({ ...item, id: `seed-${idx}` })));
            }
          }
        } else {
          // Fallback mock data
          setCourses(INITIAL_COURSES.map((item, idx) => ({ ...item, id: `seed-${idx}` })));
        }
      } catch (err) {
        if (isMounted) {
          setCourses(INITIAL_COURSES.map((item, idx) => ({ ...item, id: `seed-${idx}` })));
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchCourses();
    const savedEnrolled = localStorage.getItem('karakterinoo_enrolled');
    if (savedEnrolled) {
      try { setEnrolledCourses(JSON.parse(savedEnrolled)); } catch (e) {}
    }

    return () => { isMounted = false; };
  }, []);

  const handleEnroll = (courseId: string, courseTitle: string) => {
    if (enrolledCourses.includes(courseId)) {
      setToast(`شما قبلاً در دوره «${courseTitle}» ثبت‌نام کرده‌اید.`);
      setTimeout(() => setToast(null), 3500);
      return;
    }
    const updated = [...enrolledCourses, courseId];
    setEnrolledCourses(updated);
    localStorage.setItem('karakterinoo_enrolled', JSON.stringify(updated));
    setToast(`تبریک! با موفقیت در دوره «${courseTitle}» ثبت‌نام شدید.`);
    setTimeout(() => setToast(null), 4000);
  };

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-neutral-900 pb-16" dir="rtl">
      {toast && (
        <div className="fixed top-20 start-1/2 -translate-x-1/2 z-50 bg-[#6C5CE7] text-white px-6 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-fade-in border border-white/20">
          <Sparkles className="w-5 h-5 text-[#FF7675]" />
          <span className="font-medium">{toast}</span>
        </div>
      )}

      {/* Hero Header */}
      <div className="bg-[#6C5CE7] text-white py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#FF7675_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto relative z-10 text-center space-y-4">
          <span className="inline-block bg-[#FF7675]/20 text-[#FF7675] border border-[#FF7675]/30 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide">
            مسیری گام‌به‌گام تا تسلط بر طراحی کاراکتر
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight">مسیر یادگیری و آکادمی کاراکترینو</h1>
          <p className="max-w-2xl mx-auto text-white/80 text-sm md:text-base">
            از صفر تا ساخت حرفه‌ای‌ترین کاراکترهای گیم و انیمه با هوش مصنوعی و ترفندهای استودیوهای بزرگ دنیا.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        {/* Filters and Search Bar */}
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-neutral-200 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <input
                type="text"
                placeholder="جستجوی دوره، استاد یا موضوع..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full ps-11 pe-4 py-3 bg-[#F8F9FA] border border-neutral-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0 items-center">
              <Filter className="w-4 h-4 text-neutral-400 shrink-0 ms-1" />
              {[
                { id: 'all', label: 'همه دسته‌ها' },
                { id: 'graphics', label: 'گرافیک هوش مصنوعی' },
                { id: 'rigging', label: 'ژست‌دهی و ریگ' },
                { id: 'animation', label: 'انیمیشن' },
                { id: 'concept', label: 'کانسپت آرت' }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-[#6C5CE7] text-white shadow-md'
                      : 'bg-[#F8F9FA] text-neutral-600 hover:bg-neutral-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Level Filter */}
            <div className="flex gap-2 justify-end items-center">
              {['all', 'مبتدی', 'متوسط', 'پیشرفته'].map(lvl => (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                    selectedLevel === lvl
                      ? 'bg-[#FF7675] text-white shadow-md'
                      : 'bg-[#F8F9FA] text-neutral-600 hover:bg-neutral-200'
                  }`}
                >
                  {lvl === 'all' ? 'همه سطوح' : lvl}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        <div className="mt-10">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="bg-white rounded-2xl h-80 animate-pulse border border-neutral-200" />
              ))}
            </div>
          ) : filteredCourses.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-neutral-200 p-8 space-y-4">
              <BookOpen className="w-16 h-16 text-neutral-300 mx-auto" />
              <h3 className="text-lg font-bold">دوری‌ای با این مشخصات یافت نشد</h3>
              <p className="text-sm text-neutral-500">لطفاً کلیدواژه یا فیلترهای جستجو را تغییر دهید.</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setSelectedLevel('all'); }}
                className="px-5 py-2 bg-[#6C5CE7] text-white text-sm font-medium rounded-xl hover:bg-[#5b4be2] transition-colors"
              >
                پاک کردن فیلترها
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map(course => {
                const isEnrolled = enrolledCourses.includes(course.id);
                return (
                  <div key={course.id} className="bg-white rounded-3xl overflow-hidden shadow-lg border border-neutral-200 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                    <div className="relative h-48 overflow-hidden bg-neutral-100">
                      <img
                        src={course.image || ART_IMAGE}
                        alt={course.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                      <div className="absolute top-3 start-3 bg-[#6C5CE7] text-white text-xs px-3 py-1 rounded-full font-bold shadow-md">
                        {course.level}
                      </div>
                      <div className="absolute top-3 end-3 bg-white/90 backdrop-blur-md text-neutral-800 text-xs px-3 py-1 rounded-full font-bold shadow">
                        {course.category === 'graphics' ? 'گرافیک' : course.category === 'rigging' ? 'ریگ‌بندی' : course.category === 'animation' ? 'انیمیشن' : 'کانسپت'}
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs text-neutral-500 font-medium">
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#6C5CE7]" /> {course.duration}</span>
                          <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-[#FF7675]" /> {course.studentsCount} هنرجو</span>
                        </div>
                        <h3 className="font-bold text-lg text-neutral-900 leading-snug line-clamp-2">{course.title}</h3>
                        <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed">{course.description}</p>
                      </div>

                      <div className="pt-4 border-t border-neutral-100 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-[#6C5CE7]/10 text-[#6C5CE7] font-bold text-xs flex items-center justify-center">
                            {course.instructor.charAt(0)}
                          </div>
                          <span className="text-xs font-semibold text-neutral-700">{course.instructor}</span>
                        </div>

                        <button
                          onClick={() => handleEnroll(course.id, course.title)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                            isEnrolled
                              ? 'bg-emerald-500 text-white shadow-md'
                              : 'bg-[#6C5CE7] text-white hover:bg-[#5b4be2] shadow-md shadow-[#6C5CE7]/20'
                          }`}
                        >
                          {isEnrolled ? (
                            <>
                              <CheckCircle2 className="w-4 h-4" /> ثبت‌نام شده
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5 fill-current" /> ثبت‌نام رایگان دوره
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-gradient-to-r from-[#6C5CE7] to-[#8a7cf2] rounded-3xl p-8 md:p-12 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center md:text-start max-w-xl">
            <span className="bg-white/25 text-white px-3 py-1 rounded-full text-xs font-bold">گواهی‌نامه رسمی</span>
            <h2 className="text-2xl md:text-3xl font-black">آماده ورود به دنیای حرفه‌ای بازیسازی و انیمیشن هستید؟</h2>
            <p className="text-white/80 text-sm">
              با تکمیل دوره‌ها و انجام پروژه‌های عملی، مدرک معتبر کاراکترینو را دریافت کنید و به استودیوهای بازی‌سازی معرفی شوید.
            </p>
          </div>
          <button
            onClick={() => onNavigateTab && onNavigateTab?.('ai-studio')}
            className="px-8 py-4 bg-[#FF7675] hover:bg-[#ff6261] text-white font-bold rounded-2xl shadow-xl shadow-[#FF7675]/30 transition-all transform hover:-translate-y-0.5 whitespace-nowrap"
          >
            ساخت کاراکتر در استودیو هوش مصنوعی
          </button>
        </div>
      </div>
    </div>
  );
}
