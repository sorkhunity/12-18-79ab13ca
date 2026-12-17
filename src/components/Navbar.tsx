import React from 'react';
import { 
  Sparkles, 
  BookOpen, 
  CreditCard, 
  Settings, 
  User as UserIcon, 
  LogOut, 
  Menu, 
  X, 
  ShieldCheck,
  GamepadStart
} from 'lucide-react';
import { User, TabType } from '../types';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  user: User | null;
  onOpenAuth: () => void;
  onOpenProfile: () => void;
}

export function Navbar({ activeTab, setActiveTab, user = {}, onOpenAuth, onOpenProfile }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navItems = [
    { id: 'home' as TabType, label: 'صفحه اصلی' },
    { id: 'studio' as TabType, label: 'استودیو هوش مصنوعی', icon: Sparkles },
    { id: 'learning' as TabType, label: 'مسیر یادگیری', icon: BookOpen },
    { id: 'pricing' as TabType, label: 'تعرفه‌ها و اشتراک', icon: CreditCard },
  ];

  const handleNavClick = (id: TabType) => {
    setActiveTab?.(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#6C5CE7] text-white shadow-md transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        
        {/* Brand Logo & Name */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex cursor-pointer items-center gap-3 transition-transform hover:scale-105"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF7675] shadow-inner text-[#111111] font-black text-xl">
            ک
          </div>
          <div>
            <span className="block text-lg font-black tracking-tight text-white">کاراکترینو</span>
            <span className="block text-[11px] font-medium text-white/80">Karakterinoo • استودیو گیم و انیمه</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-all ${
                  isActive 
                    ? 'bg-[#FF7675] text-[#111111] shadow-lg scale-105' 
                    : 'text-white/90 hover:bg-white/15 hover:text-white'
                }`}
              >
                {Icon && <Icon className="h-4 w-4" />}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Header Actions */}
        <div className="hidden items-center gap-3 md:flex">
          {/* Admin Panel Button - Always Visible */}
          <button
            onClick={() => handleNavClick('admin')}
            className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
              activeTab === 'admin' 
                ? 'bg-[#FF7675] text-[#111111] shadow-lg' 
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            <span>پنل مدیریت</span>
          </button>

          {user ? (
            <button
              onClick={onOpenProfile}
              className="flex items-center gap-2 rounded-xl bg-white/25 px-4 py-2 text-sm font-bold text-white transition-all hover:bg-white/35 shadow-sm"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FF7675] text-[#111111] text-xs font-bold">
                {user.name.charAt(0)}
              </div>
              <span>{user.name}</span>
            </button>
          ) : (
            <button
              onClick={onOpenAuth}
              className="rounded-xl bg-[#FF7675] px-5 py-2.5 text-sm font-black text-[#111111] shadow-lg transition-all hover:bg-[#ff5252] hover:scale-105 active:scale-95"
            >
              ورود / ثبت‌نام
            </button>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => handleNavClick('admin')}
            aria-label="پنل مدیریت"
            className="rounded-lg bg-white/20 p-2 text-white"
          >
            <ShieldCheck className="h-5 w-5" />
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="منو"
            className="rounded-xl bg-white/20 p-2.5 text-white transition-colors hover:bg-white/30"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="absolute inset-x-0 top-full bg-[#6C5CE7] border-t border-white/20 px-4 py-5 shadow-2xl md:hidden">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-base font-bold transition-all ${
                    isActive ? 'bg-[#FF7675] text-[#111111]' : 'text-white/90 hover:bg-white/15'
                  }`}
                >
                  {Icon && <Icon className="h-5 w-5" />}
                  {item.label}
                </button>
              );
            })}

            <div className="my-2 border-t border-white/20 pt-3">
              <button
                onClick={() => handleNavClick('admin')}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-base font-bold transition-all ${
                  activeTab === 'admin' ? 'bg-[#FF7675] text-[#111111]' : 'text-white/90 hover:bg-white/15'
                }`}
              >
                <ShieldCheck className="h-5 w-5" />
                <span>پنل مدیریت ادمین</span>
              </button>
            </div>

            <div className="pt-2">
              {user ? (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenProfile?.();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/25 py-3 text-base font-bold text-white"
                >
                  <UserIcon className="h-5 w-5" />
                  <span>پروفایل کاربری ({user.name})</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth?.();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF7675] py-3 text-base font-black text-[#111111] shadow-lg"
                >
                  <span>ورود / ثبت‌نام با گوگل</span>
                </button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
