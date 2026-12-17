import React, { useState, useEffect } from 'react';
import { Plan, Order } from '../types';
import { PLANS } from '../data/mockData';
import { Check, ShieldCheck, Sparkles, CreditCard, Clock, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

interface PricingProps {
  onNavigateTab?: (tab: string) => void;
}

export function Pricing({ onNavigateTab }: PricingProps) {
  const [plans, setPlans] = useState<Plan[]>(PLANS);
  const [user, setUser] = useState<any>(null);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);
  const [userOrders, setUserOrders] = useState<Order[]>([]);

  useEffect(() => {
    let isMounted = true;
    const loadAuthAndOrders = async () => {
      try {
        if (typeof auth !== 'undefined' && auth.me) {
          const me = await auth.me();
          if (isMounted) setUser(me);
        }
        if (typeof db !== 'undefined' && db.query) {
          const res = await db.query('orders', { order: { field: 'created_at', dir: 'desc' } });
          if (isMounted && res && res.rows) {
            setUserOrders(res.rows);
          }
        } else {
          const saved = localStorage.getItem('karakterinoo_orders');
          if (saved && isMounted) {
            setUserOrders(JSON.parse(saved));
          }
        }
      } catch (err) {
        console.error(err);
      }
    };
    loadAuthAndOrders();
    return () => { isMounted = false; };
  }, []);

  const handleOpenPurchase = (plan: Plan) => {
    setSelectedPlan(plan);
    setShowModal(true);
  };

  const handleConfirmPurchase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;
    setLoading(true);

    try {
      const orderData: Omit<Order, 'id'> = {
        userName: user?.user?.name || user?.name || 'کاربر مهمان',
        userEmail: user?.user?.email || user?.email || 'guest@karakterinoo.ir',
        planName: selectedPlan.name,
        price: selectedPlan.price,
        status: 'pending',
        date: new Date().toLocaleDateString('fa-IR'),
        note: 'ثبت درخواست خرید پلن توسط کاربر'
      };

      if (typeof db !== 'undefined' && db.insert) {
        await db.insert('orders', orderData);
      } else {
        const newOrder: Order = {
          id: `ord-${Date.now()}`,
          ...orderData
        };
        const updatedOrders = [newOrder, ...userOrders];
        setUserOrders(updatedOrders);
        localStorage.setItem('karakterinoo_orders', JSON.stringify(updatedOrders));
      }

      setToast(`درخواست خرید ${selectedPlan.name} با موفقیت ثبت شد و در انتظار تأیید مدیر است.`);
      setShowModal(false);
      setSelectedPlan(null);
      setTimeout(() => setToast(null), 5000);
    } catch (err) {
      console.error(err);
      setToast('خطا در ثبت درخواست. لطفاً دوباره تلاش کنید.');
      setTimeout(() => setToast(null), 4000);
    } finally {
      setLoading(false);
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

      {/* Header section */}
      <div className="bg-[#6C5CE7] text-white py-16 px-4 relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#FF7675_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-4xl mx-auto relative z-10 space-y-4">
          <span className="inline-block bg-[#FF7675]/20 text-[#FF7675] border border-[#FF7675]/30 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide">
            تعرفه‌های اشتراک و استودیوی حرفه‌ای
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight">پلن مناسب رویای خود را انتخاب کنید</h1>
          <p className="max-w-2xl mx-auto text-white/80 text-sm md:text-base">
            با پلن‌های کاراکترینو به قدرت کامل هوش مصنوعی ژست‌دهی کاراکتر و دوره‌های تخصصی دسترسی داشته باشید.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white rounded-3xl p-8 shadow-xl border flex flex-col justify-between relative transition-all duration-300 hover:-translate-y-1 ${
                plan.popular
                  ? 'border-[#6C5CE7] ring-4 ring-[#6C5CE7]/20 shadow-2xl scale-105 z-10'
                  : 'border-neutral-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 start-1/2 -translate-x-1/2 bg-[#FF7675] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md uppercase tracking-wider">
                  محبوب‌ترین انتخاب هنرجویان
                </div>
              )}

              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-xl font-black text-neutral-900">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 pt-2">
                    <span className="text-3xl md:text-4xl font-black text-[#6C5CE7]">{plan.priceFormatted}</span>
                  </div>
                  <p className="text-xs text-neutral-500">دسترسی ماهانه با قابلیت تمدید آسان</p>
                </div>

                <div className="space-y-3 pt-4 border-t border-neutral-100">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#6C5CE7]/10 text-[#6C5CE7] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <span className="text-xs md:text-sm text-neutral-700 leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => handleOpenPurchase(plan)}
                  className={`w-full py-4 rounded-2xl font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 ${
                    plan.popular
                      ? 'bg-[#6C5CE7] hover:bg-[#5b4be2] text-white shadow-[#6C5CE7]/30'
                      : 'bg-neutral-900 hover:bg-neutral-800 text-white shadow-neutral-900/20'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  خرید و ثبت درخواست پلن
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* User's recent orders / requests */}
        <div className="mt-16 bg-white rounded-3xl p-8 shadow-xl border border-neutral-200 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-xl font-bold text-neutral-900">وضعیت درخواست‌های خرید شما</h2>
              <p className="text-xs text-neutral-500">پس از ثبت درخواست، مدیر ادمین آن را بررسی و تأیید خواهد کرد.</p>
            </div>
            <div className="bg-[#F8F9FA] px-4 py-2 rounded-xl text-xs font-semibold text-neutral-600 border border-neutral-200">
              کل درخواست‌ها: {userOrders.length}
            </div>
          </div>

          {userOrders.length === 0 ? (
            <div className="text-center py-12 bg-[#F8F9FA] rounded-2xl border border-dashed border-neutral-300 space-y-3">
              <Clock className="w-10 h-10 text-neutral-400 mx-auto" />
              <p className="text-sm font-medium text-neutral-600">هنوز درخواستی ثبت نکرده‌اید.</p>
              <p className="text-xs text-neutral-400">یکی از پلن‌های بالا را انتخاب کرده و دکمه خرید را بزنید.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-start text-sm">
                <thead>
                  <tr className="border-b border-neutral-200 text-xs text-neutral-500 bg-[#F8F9FA]">
                    <th className="py-3 px-4 text-start font-semibold">عنوان پلن</th>
                    <th className="py-3 px-4 text-start font-semibold">مبلغ (تومان)</th>
                    <th className="py-3 px-4 text-start font-semibold">تاریخ ثبت</th>
                    <th className="py-3 px-4 text-start font-semibold">وضعیت تأیید</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {userOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-neutral-50/50 transition-colors">
                      <td className="py-4 px-4 font-bold text-neutral-900">{order.planName}</td>
                      <td className="py-4 px-4 font-semibold text-[#6C5CE7]">{(order.price ?? 0).toLocaleString('fa-IR')} تومان</td>
                      <td className="py-4 px-4 text-xs text-neutral-500">{order.date}</td>
                      <td className="py-4 px-4">
                        {order.status === 'approved' && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">
                            <CheckCircle className="w-3.5 h-3.5" /> تأیید شده
                          </span>
                        )}
                        {order.status === 'pending' && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700">
                            <Clock className="w-3.5 h-3.5 animate-spin" /> در انتظار تأیید مدیر
                          </span>
                        )}
                        {order.status === 'rejected' && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-700">
                            <XCircle className="w-3.5 h-3.5" /> رد شده
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Purchase Modal / Dialog */}
      {showModal && selectedPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl border border-neutral-200 space-y-6 relative" onClick={(e) => e.stopPropagation()}>
            <div className="text-center space-y-2">
              <div className="w-14 h-14 bg-[#6C5CE7]/10 text-[#6C5CE7] rounded-2xl flex items-center justify-center mx-auto mb-3">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-neutral-900">تأیید نهایی درخواست خرید</h3>
              <p className="text-xs text-neutral-500">شما در حال ثبت درخواست برای «{selectedPlan.name}» هستید.</p>
            </div>

            <div className="bg-[#F8F9FA] rounded-2xl p-4 space-y-3 border border-neutral-200 text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-500">پلن انتخابی:</span>
                <span className="font-bold text-neutral-900">{selectedPlan.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">مبلغ قابل پرداخت:</span>
                <span className="font-bold text-[#6C5CE7]">{selectedPlan.priceFormatted}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">حساب کاربری:</span>
                <span className="font-medium text-neutral-700">{user?.user?.email || user?.email || 'مهمان'}</span>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-800 leading-relaxed flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <span>پس از ثبت، درخواست شما برای بررسی به پنل مدیریت ارسال می‌شود و پس از تأیید ادمین، دسترسی استودیو فعال خواهد شد.</span>
            </div>

            <form onSubmit={handleConfirmPurchase} className="space-y-3">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-[#6C5CE7] hover:bg-[#5b4be2] text-white font-bold rounded-2xl shadow-xl shadow-[#6C5CE7]/30 transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Check className="w-5 h-5" /> ثبت نهایی و ارسال به مدیر
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="w-full py-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-bold rounded-2xl transition-all text-sm"
              >
                انصراف
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
