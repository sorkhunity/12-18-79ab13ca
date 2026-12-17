import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { AIStudio } from './components/AIStudio';
import { LearningPath } from './components/LearningPath';
import { Pricing } from './components/Pricing';
import { AdminPanel } from './components/AdminPanel';
import { TabType, AppUser, Character, Course, Order } from './types';
import { INITIAL_CHARACTERS, INITIAL_COURSES, PLANS } from './data/mockData';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('home');
  const [user, setUser] = useState<AppUser | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Initialize DB mock data in localStorage if empty
  useEffect(() => {
    if (!localStorage.getItem('karakterinoo_characters')) {
      const chars = INITIAL_CHARACTERS.map((c, i) => ({ ...c, id: `char_${i + 1}` }));
      localStorage.setItem('karakterinoo_characters', JSON.stringify(chars));
    }
    if (!localStorage.getItem('karakterinoo_courses')) {
      const courses = INITIAL_COURSES.map((c, i) => ({ ...c, id: `course_${i + 1}` }));
      localStorage.setItem('karakterinoo_courses', JSON.stringify(courses));
    }
    if (!localStorage.getItem('karakterinoo_orders')) {
      const sampleOrders: Order[] = [
        {
          id: 'ord_1',
          userName: 'سارا تهرانی',
          userEmail: 'sara@example.com',
          planName: 'پلن نقره‌ای',
          price: 2000000,
          status: 'approved',
          date: '۱۴۰۳/۰۸/۱۵'
        },
        {
          id: 'ord_2',
          userName: 'آریا راد',
          userEmail: 'aria@example.com',
          planName: 'پلن طلایی',
          price: 2500000,
          status: 'pending',
          date: '۱۴۰۳/۰۸/۱۸'
        }
      ];
      localStorage.setItem('karakterinoo_orders', JSON.stringify(sampleOrders));
    }

    // Check signed in user
    const savedUser = localStorage.getItem('karakterinoo_current_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleLogin = (loggedUser: AppUser) => {
    setUser(loggedUser);
    localStorage.setItem('karakterinoo_current_user', JSON.stringify(loggedUser));
    setAuthModalOpen(false);
    showToast(`خوش آمدید، ${loggedUser.name}!`);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('karakterinoo_current_user');
    setProfileModalOpen(false);
    showToast('از حساب کاربری خارج شدید.');
    setCurrentTab('home');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-neutral-900 font-sans antialiased selection:bg-[#6C5CE7] selection:text-white" dir="rtl">
      {/* Navbar */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        user={user}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenProfile={() => setProfileModalOpen(true)}
        onOpenAdmin={() => {
          if (user?.role === 'owner') {
            setCurrentTab('admin');
          } else {
            // Admin login prompt or redirect
            setAuthModalOpen(true);
            showToast('لطفاً با حساب ادمین وارد پنل مدیریت شوید.');
          }
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentTab === 'home' && (
          <Home
            onNavigate={(tab) => setCurrentTab(tab)}
            onShowToast={showToast}
          />
        )}
        {currentTab === 'ai-studio' && (
          <AIStudio user={user} onShowToast={showToast} />
        )}
        {currentTab === 'learning' && (
          <LearningPath user={user} onShowToast={showToast} />
        )}
        {currentTab === 'pricing' && (
          <Pricing user={user} onShowToast={showToast} onOpenAuth={() => setAuthModalOpen(true)} />
        )}
        {currentTab === 'admin' && (
          <AdminPanel user={user} onShowToast={showToast} onOpenAuth={() => setAuthModalOpen(true)} />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={(tab) => setCurrentTab(tab)} />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 start-6 z-50 flex items-center gap-3 bg-[#6C5CE7] text-white px-5 py-3 rounded-2xl shadow-2xl animate-bounce">
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Auth Modal (Google Login Simulator) */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl relative border border-neutral-100" dir="rtl">
            <button
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-5 start-5 text-neutral-400 hover:text-neutral-750 text-xl font-bold w-9 h-9 flex items-center justify-center rounded-full bg-neutral-100"
            >
              ✕
            </button>
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-[#6C5CE7]/10 rounded-2xl flex items-center justify-center mx-auto mb-3 text-[#6C5CE7] text-2xl font-bold">
                ✨
              </div>
              <h3 className="text-2xl font-black text-neutral-900">ورود به کاراکترینو</h3>
              <p className="text-sm text-neutral-500 mt-1">تولید کاراکترهای حرفه‌ای بازی و انیمیشن</p>
            </div>

            <div className="space-y-4">
              <button
                onClick={() => {
                  const googleUser: AppUser = {
                    id: 'usr_google_' + Date.now(),
                    name: 'علی مهدوی (کاربر گوگل)',
                    email: 'ali.mahdev@gmail.com',
                    avatar: GAMING_IMAGE,
                    plan: 'پلن رایگان',
                    role: 'member',
                    status: 'active',
                    profile: { interest: 'گیمینگ و انیمه', level: 'متوسط' }
                  };
                  handleLogin(googleUser);
                }}
                className="w-full flex items-center justify-center gap-3 py-3.5 px-4 border border-[#747775] rounded-xl hover:bg-neutral-50 transition font-medium text-[#1F1F1F] bg-white shadow-sm"
              >
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/>
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/>
                  <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/>
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/>
                </svg>
                ورود با حساب گوگل
              </button>

              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-neutral-200"></div>
                <span className="flex-shrink mx-4 text-xs text-neutral-400">یا ورود مدیر سیستم</span>
                <div className="flex-grow border-t border-neutral-200"></div>
              </div>

              <button
                onClick={() => {
                  const ownerUser: AppUser = {
                    id: 'usr_owner_01',
                    name: 'مدیر کل کاراکترینو',
                    email: 'admin@karakterinoo.ir',
                    avatar: GAMING_IMAGE,
                    plan: 'پلن طلایی (مدیر)',
                    role: 'owner',
                    status: 'active',
                    profile: { interest: 'مدیریت پلتفرم', level: 'پیشرفته' }
                  };
                  handleLogin(ownerUser);
                  setCurrentTab('admin');
                }}
                className="w-full py-3.5 px-4 bg-[#6C5CE7] hover:bg-[#5b4be2] text-white rounded-xl transition font-bold shadow-lg shadow-[#6C5CE7]/30 text-center"
              >
                ورود سریع به عنوان ادمین کل
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Profile Modal */}
      {profileModalOpen && user && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl relative border border-neutral-100" dir="rtl">
            <button
              onClick={() => setProfileModalOpen(false)}
              className="absolute top-5 start-5 text-neutral-400 hover:text-neutral-750 text-xl font-bold w-9 h-9 flex items-center justify-center rounded-full bg-neutral-100"
            >
              ✕
            </button>
            <div className="flex items-center gap-4 mb-6">
              <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-2xl object-cover ring-2 ring-[#6C5CE7]" />
              <div>
                <h3 className="text-xl font-black text-neutral-900">{user.name}</h3>
                <p className="text-sm text-neutral-500">{user.email}</p>
                <span className="inline-block mt-1 px-3 py-0.5 bg-[#FF7675]/10 text-[#FF7675] text-xs font-bold rounded-full">
                  {user.plan}
                </span>
              </div>
            </div>

            <div className="space-y-3 bg-neutral-50 p-4 rounded-2xl mb-6 text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-500">نقش کاربری:</span>
                <span className="font-bold text-neutral-900">{user.role === 'owner' ? 'مدیر سیستم (Owner)' : 'عضو پلتفرم'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">وضعیت حساب:</span>
                <span className="font-bold text-emerald-600">فعال و تایید شده</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">علاقه‌مندی:</span>
                <span className="font-bold text-neutral-900">{user.profile?.interest || 'گیمینگ'}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleLogout}
                className="flex-1 py-3 bg-[#FF7675] hover:bg-[#ff6160] text-white rounded-xl font-bold transition shadow-md shadow-[#FF7675]/20 text-center"
              >
                خروج از حساب
              </button>
              <button
                onClick={() => setProfileModalOpen(false)}
                className="flex-1 py-3 bg-neutral-200 hover:bg-neutral-300 text-neutral-800 rounded-xl font-bold transition text-center"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
