import React, { useState, useEffect } from 'react';
import { Order, AppUser, Course, Character } from '../types';
import { INITIAL_COURSES, INITIAL_CHARACTERS } from '../data/mockData';
import { Users, ShoppingBag, BookOpen, Sparkles, CheckCircle2, XCircle, Shield, Trash2, Edit3, Plus, RefreshCw, AlertCircle } from 'lucide-react';

export function AdminPanel() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<AppUser[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [activeTab, setActiveTab] = useState<'orders' | 'users' | 'courses' | 'characters'>('orders');
  const [loading, setLoading] = useState<boolean>(true);
  const [toast, setToast] = useState<string | null>(null);

  // New course modal state
  const [showCourseModal, setShowCourseModal] = useState<boolean>(false);
  const [newCourseTitle, setNewCourseTitle] = useState('');
  const [newCourseCat, setNewCourseCat] = useState<'graphics' | 'rigging' | 'animation' | 'concept'>('graphics');
  const [newCourseLevel, setNewCourseLevel] = useState<'مبتدی' | 'متوسط' | 'پیشرفته'>('مبتدی');
  const [newCourseInstructor, setNewCourseInstructor] = useState('');
  const [newCourseDuration, setNewCourseDuration] = useState('');
  const [newCourseDesc, setNewCourseDesc] = useState('');

  const loadAdminData = async () => {
    setLoading(true);
    try {
      // Load orders
      if (typeof db !== 'undefined' && db.query) {
        const ordRes = await db.query('orders', { order: { field: 'created_at', dir: 'desc' } });
        if (ordRes && ordRes.rows) setOrders(ordRes.rows);

        const usrRes = await db.query('users', { order: { field: 'created_at', dir: 'desc' } });
        if (usrRes && usrRes.rows) setUsers(usrRes.rows);

        const crsRes = await db.query('courses', { order: { field: 'created_at', dir: 'desc' } });
        if (crsRes && crsRes.rows) setCourses(crsRes.rows.length > 0 ? crsRes.rows : INITIAL_COURSES.map((c, i) => ({ ...c, id: `crs-${i}` })));

        const charRes = await db.query('characters', { order: { field: 'created_at', dir: 'desc' } });
        if (charRes && charRes.rows) setCharacters(charRes.rows.length > 0 ? charRes.rows : INITIAL_CHARACTERS.map((ch, i) => ({ ...ch, id: `ch-${i}` })));
      } else {
        const savedOrders = localStorage.getItem('karakterinoo_orders');
        if (savedOrders) setOrders(JSON.parse(savedOrders));

        const savedUsers = localStorage.getItem('karakterinoo_users');
        if (savedUsers) setUsers(JSON.parse(savedUsers));
        else {
          setUsers([
            { id: 'usr-1', name: 'کیاوش راد', email: 'kiawash@karakterinoo.ir', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde', plan: 'پلن طلایی', role: 'owner', status: 'active', created_at: '1403/01/10' },
            { id: 'usr-2', name: 'سارا تهرانی', email: 'sara@example.com', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330', plan: 'پلن نقره‌ای', role: 'member', status: 'active', created_at: '1403/02/12' },
            { id: 'usr-3', name: 'دانیال مهدوی', email: 'danial@example.com', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61', plan: 'پلن برنز', role: 'member', status: 'active', created_at: '1403/02/18' }
          ]);
        }

        const savedCourses = localStorage.getItem('karakterinoo_courses');
        if (savedCourses) setCourses(JSON.parse(savedCourses));
        else setCourses(INITIAL_COURSES.map((c, i) => ({ ...c, id: `crs-${i}` })));

        const savedChars = localStorage.getItem('karakterinoo_characters');
        if (savedChars) setCharacters(JSON.parse(savedChars));
        else setCharacters(INITIAL_CHARACTERS.map((ch, i) => ({ ...ch, id: `ch-${i}` })));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleReviewOrder = async (orderId: string, status: 'approved' | 'rejected') => {
    try {
      if (typeof db !== 'undefined' && db.update) {
        await db.update('orders', orderId, { status });
      } else {
        const updated = orders.map(o => o.id === orderId ? { ...o, status } : o);
        setOrders(updated);
        localStorage.setItem('karakterinoo_orders', JSON.stringify(updated));
      }
      setToast(status === 'approved' ? 'درخواست خرید با موفقیت تأیید شد.' : 'درخواست خرید رد شد.');
      setTimeout(() => setToast(null), 3000);
      loadAdminData();
    } catch (err) {
      console.error(err);
      setToast('خطا در به‌روزرسانی سفارش.');
      setTimeout(() => setToast(null), 3000);
    }
  };

  const handleToggleUserStatus = async (userId: string, currentStatus: 'active' | 'suspended') => {
    const newStatus = currentStatus === 'active' ? 'suspended' : 'active';
    try {
      if (typeof db !== 'undefined' && db.update) {
        await db.update('users', userId, { status: newStatus });
      } else {
        const updated = users.map(u => u.id === userId ? { ...u, status: newStatus } : u);
        setUsers(updated);
        localStorage.setItem('karakterinoo_users', JSON.stringify(updated));
      }
      setToast(`وضعیت کاربر با موفقیت تغییر کرد.`);
      setTimeout(() => setToast(null), 3000);
      loadAdminData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteCourse = async (courseId: string) => {
    if (!confirm('آیا از حذف این دوره مطمئن هستید؟')) return;
    try {
      if (typeof db !== 'undefined' && db.remove) {
        await db.remove('courses', courseId);
      } else {
        const updated = courses.filter(c => c.id !== courseId);
        setCourses(updated);
        localStorage.setItem('karakterinoo_courses', JSON.stringify(updated));
      }
      setToast('دوره با موفقیت حذف شد.');
      setTimeout(() => setToast(null), 3000);
      loadAdminData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseTitle || !newCourseInstructor) return;
    try {
      const newCourseData = {
        title: newCourseTitle,
        category: newCourseCat,
        level: newCourseLevel,
        instructor: newCourseInstructor,
        duration: newCourseDuration || '۳ ساعت',
        studentsCount: 1,
        image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e',
        description: newCourseDesc || 'دوره آموزشی تخصصی کاراکترینو'
      };

      if (typeof db !== 'undefined' && db.insert) {
        await db.insert('courses', newCourseData);
      } else {
        const item = { id: `crs-${Date.now()}`, ...newCourseData };
        const updated = [item, ...courses];
        setCourses(updated);
        localStorage.setItem('karakterinoo_courses', JSON.stringify(updated));
      }

      setToast('دوره جدید با موفقیت اضافه شد.');
      setShowCourseModal(false);
      setNewCourseTitle('');
      setNewCourseInstructor('');
      setNewCourseDuration('');
      setNewCourseDesc('');
      setTimeout(() => setToast(null), 3000);
      loadAdminData();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-neutral-900 pb-20" dir="rtl">
      {toast && (
        <div className="fixed top-20 start-1/2 -translate-x-1/2 z-50 bg-[#6C5CE7] text-white px-6 py-3 rounded-2xl shadow-xl flex items-center gap-3 animate-fade-in border border-white/20">
          <Sparkles className="w-5 h-5 text-[#FF7675]" />
          <span className="font-medium">{toast}</span>
        </div>
      )}

      {/* Admin Header */}
      <div className="bg-[#6C5CE7] text-white py-12 px-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2 text-center md:text-start">
            <span className="bg-[#FF7675]/20 text-[#FF7675] border border-[#FF7675]/30 px-3.5 py-1 rounded-full text-xs font-bold tracking-wide">
              پنل مدیریت کل سیستم
            </span>
            <h1 className="text-2xl md:text-4xl font-black">مدیریت پلتفرم کاراکترینو</h1>
            <p className="text-white/80 text-sm">بررسی سفارشات خرید، مدیریت کاربران، دوره‌ها و کاراکترهای هوش مصنوعی.</p>
          </div>
          <button
            onClick={loadAdminData}
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-2.5 rounded-2xl font-bold text-sm flex items-center gap-2 transition-all"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            بروزرسانی داده‌ها
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-neutral-200 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-neutral-400">سفارشات خرید</span>
              <h3 className="text-2xl font-black text-neutral-900">{orders.length}</h3>
              <span className="text-[11px] text-amber-600 font-semibold">{orders.filter(o => o.status === 'pending').length} در انتظار تأیید</span>
            </div>
            <div className="w-14 h-14 bg-[#6C5CE7]/10 text-[#6C5CE7] rounded-2xl flex items-center justify-center">
              <ShoppingBag className="w-7 h-7" />
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl border border-neutral-200 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-neutral-400">کاربران ثبت‌نامی</span>
              <h3 className="text-2xl font-black text-neutral-900">{users.length}</h3>
              <span className="text-[11px] text-emerald-600 font-semibold">فعال در پلتفرم</span>
            </div>
            <div className="w-14 h-14 bg-[#FF7675]/10 text-[#FF7675] rounded-2xl flex items-center justify-center">
              <Users className="w-7 h-7" />
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl border border-neutral-200 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-neutral-400">دوره‌های آموزشی</span>
              <h3 className="text-2xl font-black text-neutral-900">{courses.length}</h3>
              <span className="text-[11px] text-[#6C5CE7] font-semibold">آماده یادگیری</span>
            </div>
            <div className="w-14 h-14 bg-[#6C5CE7]/10 text-[#6C5CE7] rounded-2xl flex items-center justify-center">
              <BookOpen className="w-7 h-7" />
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl border border-neutral-200 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-neutral-400">کاراکترهای تولیدی</span>
              <h3 className="text-2xl font-black text-neutral-900">{characters.length}</h3>
              <span className="text-[11px] text-purple-600 font-semibold">خلق شده با AI</span>
            </div>
            <div className="w-14 h-14 bg-[#FF7675]/10 text-[#FF7675] rounded-2xl flex items-center justify-center">
              <Sparkles className="w-7 h-7" />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-neutral-200 pb-4 mb-8 overflow-x-auto">
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'orders'
                ? 'bg-[#6C5CE7] text-white shadow-lg shadow-[#6C5CE7]/30'
                : 'bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            مدیریت سفارشات خرید ({orders.length})
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'users'
                ? 'bg-[#6C5CE7] text-white shadow-lg shadow-[#6C5CE7]/30'
                : 'bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200'
            }`}
          >
            <Users className="w-4 h-4" />
            کاربران پلتفرم ({users.length})
          </button>

          <button
            onClick={() => setActiveTab('courses')}
            className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'courses'
                ? 'bg-[#6C5CE7] text-white shadow-lg shadow-[#6C5CE7]/30'
                : 'bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            مدیریت دوره‌های آموزشی ({courses.length})
          </button>

          <button
            onClick={() => setActiveTab('characters')}
            className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all flex items-center gap-2 shrink-0 ${
              activeTab === 'characters'
                ? 'bg-[#6C5CE7] text-white shadow-lg shadow-[#6C5CE7]/30'
                : 'bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            کاراکترهای گالری ({characters.length})
          </button>
        </div>

        {/* Tab 1: Orders */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-neutral-200 space-y-6">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <h2 className="text-xl font-bold text-neutral-900">سفارشات خرید اشتراک</h2>
              <span className="text-xs text-neutral-500">تأیید درخواست‌ها دسترسی کاربران را به استودیو آزاد می‌کند.</span>
            </div>

            {orders.length === 0 ? (
              <div className="text-center py-12 text-neutral-400">هنوز سفارشی ثبت نشده است.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-start text-sm">
                  <thead>
                    <tr className="border-b border-neutral-200 text-xs text-neutral-500 bg-[#F8F9FA]">
                      <th className="py-3 px-4 text-start font-semibold">کاربر</th>
                      <th className="py-3 px-4 text-start font-semibold">ایمیل</th>
                      <th className="py-3 px-4 text-start font-semibold">پلن درخواستی</th>
                      <th className="py-3 px-4 text-start font-semibold">مبلغ</th>
                      <th className="py-3 px-4 text-start font-semibold">تاریخ</th>
                      <th className="py-3 px-4 text-start font-semibold">وضعیت</th>
                      <th className="py-3 px-4 text-start font-semibold">عملیات مدیر</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {orders.map((order) => (
                      <tr key={order.id} className="hover:bg-neutral-50/50 transition-colors">
                        <td className="py-4 px-4 font-bold text-neutral-900">{order.userName}</td>
                        <td className="py-4 px-4 text-xs text-neutral-500">{order.userEmail}</td>
                        <td className="py-4 px-4 font-semibold text-[#6C5CE7]">{order.planName}</td>
                        <td className="py-4 px-4 font-semibold">{(order.price ?? 0).toLocaleString('fa-IR')} تومان</td>
                        <td className="py-4 px-4 text-xs text-neutral-500">{order.date}</td>
                        <td className="py-4 px-4">
                          {order.status === 'approved' && (
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">تأیید شده</span>
                          )}
                          {order.status === 'pending' && (
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700">در انتظار بررسی</span>
                          )}
                          {order.status === 'rejected' && (
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-700">رد شده</span>
                          )}
                        </td>
                        <td className="py-4 px-4 flex items-center gap-2">
                          {order.status !== 'approved' && (
                            <button
                              onClick={() => handleReviewOrder(order.id, 'approved')}
                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" /> تأیید
                            </button>
                          )}
                          {order.status !== 'rejected' && (
                            <button
                              onClick={() => handleReviewOrder(order.id, 'rejected')}
                              className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition-all flex items-center gap-1"
                            >
                              <XCircle className="w-3.5 h-3.5" /> رد
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Users */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-neutral-200 space-y-6">
            <h2 className="text-xl font-bold text-neutral-900">لیست کاربران ثبت‌نامی</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-start text-sm">
                <thead>
                  <tr className="border-b border-neutral-200 text-xs text-neutral-500 bg-[#F8F9FA]">
                    <th className="py-3 px-4 text-start font-semibold">کاربر</th>
                    <th className="py-3 px-4 text-start font-semibold">ایمیل</th>
                    <th className="py-3 px-4 text-start font-semibold">نقش</th>
                    <th className="py-3 px-4 text-start font-semibold">پلن فعال</th>
                    <th className="py-3 px-4 text-start font-semibold">وضعیت</th>
                    <th className="py-3 px-4 text-start font-semibold">مدیریت</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-neutral-50/50 transition-colors">
                      <td className="py-4 px-4 font-bold text-neutral-900 flex items-center gap-3">
                        <img src={u.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde'} alt={u.name} className="w-8 h-8 rounded-full object-cover" />
                        {u.name}
                      </td>
                      <td className="py-4 px-4 text-xs text-neutral-500">{u.email}</td>
                      <td className="py-4 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${u.role === 'owner' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                          {u.role === 'owner' ? 'مدیر ارشد' : 'عضو'}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-semibold text-[#6C5CE7]">{u.plan || 'رایگان'}</td>
                      <td className="py-4 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${u.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                          {u.status === 'active' ? 'فعال' : 'معلق'}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <button
                          onClick={() => handleToggleUserStatus(u.id, u.status || 'active')}
                          className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                            u.status === 'active' ? 'bg-rose-100 text-rose-700 hover:bg-rose-200' : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                          }`}
                        >
                          {u.status === 'active' ? 'تعلیق حساب' : 'فعال‌سازی'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Courses */}
        {activeTab === 'courses' && (
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-neutral-200 space-y-6">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <h2 className="text-xl font-bold text-neutral-900">مدیریت دوره‌های آموزشی</h2>
              <button
                onClick={() => setShowCourseModal(true)}
                className="px-5 py-2.5 bg-[#6C5CE7] hover:bg-[#5b4be2] text-white rounded-2xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-[#6C5CE7]/30 transition-all"
              >
                <Plus className="w-4 h-4" /> افزودن دوره جدید
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <div key={course.id} className="bg-white rounded-2xl p-5 border border-neutral-200 shadow-md space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-semibold text-neutral-500">
                      <span className="bg-[#6C5CE7]/10 text-[#6C5CE7] px-2.5 py-1 rounded-lg">{course.category}</span>
                      <span>{course.level}</span>
                    </div>
                    <h3 className="font-bold text-neutral-900 line-clamp-1">{course.title}</h3>
                    <p className="text-xs text-neutral-600 line-clamp-2">{course.description}</p>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-neutral-100">
                    <span className="text-xs text-neutral-500">مدرس: {course.instructor}</span>
                    <button
                      onClick={() => handleDeleteCourse(course.id)}
                      className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                      title="حذف دوره"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Characters */}
        {activeTab === 'characters' && (
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-neutral-200 space-y-6">
            <h2 className="text-xl font-bold text-neutral-900">کاراکترهای گالری عمومی</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {characters.map((ch) => (
                <div key={ch.id} className="bg-white rounded-2xl p-3 border border-neutral-200 shadow-sm space-y-2">
                  <img src={ch.imageUrl} alt={ch.title} className="w-full h-32 object-cover rounded-xl" />
                  <h4 className="font-bold text-xs text-neutral-900 line-clamp-1">{ch.title}</h4>
                  <span className="text-[10px] text-neutral-500 block">طراح: {ch.author}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add Course Modal */}
      {showCourseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setShowCourseModal(false)}>
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-neutral-200 space-y-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-xl font-black text-neutral-900">افزودن دوره آموزشی جدید</h3>
            <form onSubmit={handleAddCourse} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-700">عنوان دوره</label>
                <input
                  type="text"
                  required
                  value={newCourseTitle}
                  onChange={(e) => setNewCourseTitle(e.target.value)}
                  placeholder="مثال: طراحی کاراکتر فانتزی با هوش مصنوعی"
                  className="w-full px-4 py-3 bg-[#F8F9FA] border border-neutral-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-700">دسته‌بندی</label>
                  <select
                    value={newCourseCat}
                    onChange={(e: any) => setNewCourseCat(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F8F9FA] border border-neutral-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
                  >
                    <option value="graphics">گرافیک و طراحی</option>
                    <option value="rigging">ژست‌دهی و ریگ</option>
                    <option value="animation">انیمیشن</option>
                    <option value="concept">کانسپت آرت</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-700">سطح دوره</label>
                  <select
                    value={newCourseLevel}
                    onChange={(e: any) => setNewCourseLevel(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F8F9FA] border border-neutral-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
                  >
                    <option value="مبتدی">مبتدی</option>
                    <option value="متوسط">متوسط</option>
                    <option value="پیشرفته">پیشرفته</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-700">نام مدرس</label>
                  <input
                    type="text"
                    required
                    value={newCourseInstructor}
                    onChange={(e) => setNewCourseInstructor(e.target.value)}
                    placeholder="مثال: استاد کیاوش راد"
                    className="w-full px-4 py-3 bg-[#F8F9FA] border border-neutral-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-700">مدت زمان</label>
                  <input
                    type="text"
                    value={newCourseDuration}
                    onChange={(e) => setNewCourseDuration(e.target.value)}
                    placeholder="مثال: ۴ ساعت"
                    className="w-full px-4 py-3 bg-[#F8F9FA] border border-neutral-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-700">توضیحات کوتاه</label>
                <textarea
                  rows={3}
                  value={newCourseDesc}
                  onChange={(e) => setNewCourseDesc(e.target.value)}
                  placeholder="شرح سرفصل‌های دوره..."
                  className="w-full px-4 py-3 bg-[#F8F9FA] border border-neutral-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#6C5CE7]"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-[#6C5CE7] hover:bg-[#5b4be2] text-white font-bold rounded-2xl shadow-lg transition-all"
                >
                  ذخیره و افزودن دوره
                </button>
                <button
                  type="button"
                  onClick={() => setShowCourseModal(false)}
                  className="px-6 py-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold rounded-2xl transition-all text-sm"
                >
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
