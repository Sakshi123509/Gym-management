// import React, { useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import {
//   CreditCard, Lock, ShieldCheck, ArrowLeft, Check,
//   Smartphone, Building, QrCode
// } from 'lucide-react';
// import useAuth from '../hooks/useAuth';
// import paymentService from '../services/paymentService';
// import Input from '../components/common/Input';
// import Button from '../components/common/Button';

// const PLAN_PRICES_INR = {
//   Silver: '₹2,999',
//   Gold: '₹4,999',
//   Platinum: '₹7,999',
// };

// const PaymentPage = () => {
//   const { state } = useLocation();
//   const navigate = useNavigate();
//   const { setAuthenticatedUser } = useAuth();

//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [paymentMethod, setPaymentMethod] = useState('card'); // 'card', 'upi', 'netbanking'

//   const selectedPlan = PLAN_PRICES_INR[state?.plan] ? state.plan : 'Gold';
//   const price = PLAN_PRICES_INR[selectedPlan];

//   const handlePayment = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setError(null);

//     try {
//       const response = await paymentService.subscribe({
//         plan: selectedPlan,
//         paymentMethod,
//       });

//       if (response?.user) {
//         setAuthenticatedUser(response.user);
//       }

//       navigate('/dashboard', { replace: true });
//     } catch (err) {
//       setError(err.response?.data?.message || 'Payment failed. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-black text-white flex flex-col md:flex-row">
//       {/* LEFT: Order Summary */}
//       <div className="w-full md:w-1/3 bg-zinc-900 p-8 md:p-12 flex flex-col justify-between border-r border-zinc-800">
//         <div>
//           <button
//             type="button"
//             onClick={() => navigate(-1)}
//             className="flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors"
//           >
//             <ArrowLeft size={18} /> Back
//           </button>

//           <h2 className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">Order Summary</h2>
//           <h1 className="text-3xl font-black italic uppercase mb-6 text-white">
//             {selectedPlan} <span className="text-red-600">Plan</span>
//           </h1>

//           <div className="space-y-4 mb-8">
//             <div className="flex justify-between items-center text-zinc-300">
//               <span>Subscription</span>
//               <span className="font-bold text-white">{price}/mo</span>
//             </div>
//             <div className="flex justify-between items-center text-zinc-300">
//               <span>Taxes & Fees</span>
//               <span className="font-bold text-white">₹0.00</span>
//             </div>
//             <div className="h-px bg-zinc-800 my-4" />
//             <div className="flex justify-between items-center text-xl font-bold text-white">
//               <span>Total Due</span>
//               <span>{price}</span>
//             </div>
//           </div>

//           <div className="bg-black/50 p-4 rounded-xl border border-zinc-800">
//             <h3 className="font-bold flex items-center gap-2 mb-2">
//               <ShieldCheck className="text-green-500" size={18} /> Secure Checkout
//             </h3>
//             <p className="text-xs text-zinc-400">
//               Your subscription and invoice are recorded immediately in your IronForge account.
//             </p>
//           </div>
//         </div>
//         <div className="mt-8 text-xs text-zinc-500">
//           By completing this purchase, you agree to IronForge&apos;s Terms.
//         </div>
//       </div>

//       {/* RIGHT: Payment Method Selection */}
//       <div className="w-full md:w-2/3 p-8 md:p-12 bg-black relative overflow-hidden flex flex-col items-center justify-center">
//         <div
//           className="absolute inset-0 z-0 opacity-20 pointer-events-none"
//           style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}
//         />

//         <div className="relative z-10 w-full max-w-md">
//           <div className="mb-8 text-center md:text-left">
//             <h2 className="text-2xl font-bold mb-2">Select Payment Method</h2>
//             <p className="text-zinc-400">Choose how you want to pay.</p>
//           </div>

//           {error && (
//             <div className="bg-red-900/20 border border-red-500/50 text-red-400 p-3 rounded-lg text-sm mb-6">
//               {error}
//             </div>
//           )}

//           {/* PAYMENT TABS */}
//           <div className="grid grid-cols-3 gap-2 mb-8 bg-zinc-900 p-1 rounded-xl">
//             <button
//               type="button"
//               onClick={() => setPaymentMethod('card')}
//               className={`flex flex-col items-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${
//                 paymentMethod === 'card' ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-500 hover:text-white'
//               }`}
//             >
//               <CreditCard size={20} /> Card
//             </button>
//             <button
//               type="button"
//               onClick={() => setPaymentMethod('upi')}
//               className={`flex flex-col items-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${
//                 paymentMethod === 'upi' ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-500 hover:text-white'
//               }`}
//             >
//               <Smartphone size={20} /> UPI
//             </button>
//             <button
//               type="button"
//               onClick={() => setPaymentMethod('netbanking')}
//               className={`flex flex-col items-center gap-2 py-3 rounded-lg text-sm font-bold transition-all ${
//                 paymentMethod === 'netbanking' ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-500 hover:text-white'
//               }`}
//             >
//               <Building size={20} /> Bank
//             </button>
//           </div>

//           <form onSubmit={handlePayment} className="space-y-6">
//             {paymentMethod === 'card' && (
//               <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
//                 <Input label="Cardholder Name" placeholder="JOHN DOE" icon={CreditCard} required />
//                 <Input label="Card Number" placeholder="0000 0000 0000 0000" icon={Lock} required />
//                 <div className="grid grid-cols-2 gap-6">
//                   <Input label="Expiry Date" placeholder="MM/YY" required />
//                   <Input label="CVC" placeholder="123" type="password" required />
//                 </div>
//               </div>
//             )}

//             {paymentMethod === 'upi' && (
//               <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
//                 <div className="p-4 border border-zinc-800 rounded-xl bg-zinc-900/50 text-center">
//                   <div className="bg-white p-2 w-32 h-32 mx-auto rounded-lg mb-4 flex items-center justify-center">
//                     <QrCode size={100} className="text-black" />
//                   </div>
//                   <p className="text-sm text-zinc-400">Scan with any UPI App</p>
//                 </div>
//                 <div className="text-center text-zinc-500 text-sm">- OR -</div>
//                 <Input label="UPI ID / VPA" placeholder="username@oksbi" icon={Smartphone} />
//               </div>
//             )}

//             {paymentMethod === 'netbanking' && (
//               <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
//                 <div className="space-y-2">
//                   <label className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Select Bank</label>
//                   <select className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-red-600 focus:outline-none appearance-none">
//                     <option>HDFC Bank</option>
//                     <option>SBI (State Bank of India)</option>
//                     <option>ICICI Bank</option>
//                     <option>Axis Bank</option>
//                     <option>Kotak Mahindra Bank</option>
//                   </select>
//                 </div>
//                 <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800 text-sm text-zinc-400">
//                   <p>You will be redirected to your bank&apos;s secure login page to complete the transaction.</p>
//                 </div>
//               </div>
//             )}

//             <Button
//               type="submit"
//               variant="primary"
//               className="w-full mt-4"
//               size="lg"
//               isLoading={isLoading}
//               icon={Check}
//             >
//               Pay {price} via {paymentMethod === 'card' ? 'Card' : paymentMethod === 'upi' ? 'UPI' : 'Net Banking'}
//             </Button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PaymentPage;


import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CreditCard, ShieldCheck, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Navbar from '../components/layout/Navbar';
import paymentService from '../services/paymentService';
import useAuth from '../hooks/useAuth';

const PLAN_PRICES = { Silver: 2999, Gold: 4999, Platinum: 7999 };
const CYCLE_INFO = {
  monthly: { label: 'Monthly (30 Days)', mult: 1, disc: 0 },
  quarterly: { label: 'Quarterly (90 Days · 10% Off)', mult: 3, disc: 0.1 },
  annual: { label: 'Annual (365 Days · 20% Off)', mult: 12, disc: 0.2 },
};

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const [plan, setPlan] = useState(location.state?.plan || 'Gold');
  const [billingCycle, setBillingCycle] = useState(location.state?.billingCycle || 'monthly');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [processing, setProcessing] = useState(false);

  const cycle = CYCLE_INFO[billingCycle] || CYCLE_INFO.monthly;
  const amount = Math.round(PLAN_PRICES[plan] * cycle.mult * (1 - cycle.disc));

  const handleCheckout = async (e) => {
    e.preventDefault();
    setProcessing(true);
    try {
      const res = await paymentService.subscribe({ plan, paymentMethod, billingCycle });
      if (res.user) setUser(res.user);
      toast.success(res.message || `${plan} plan activated!`);
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Payment failed');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F19]">
      <Navbar />
      <main className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="text-3xl font-black text-white mb-8">Complete Membership Checkout</h1>

        <form onSubmit={handleCheckout} className="grid md:grid-cols-5 gap-6">
          <div className="md:col-span-3 glass-card rounded-3xl p-6 space-y-6">
            <div>
              <label className="text-xs font-semibold uppercase text-slate-400 block mb-2">Select Plan</label>
              <div className="grid grid-cols-3 gap-3">
                {['Silver', 'Gold', 'Platinum'].map((p) => (
                  <button
                    type="button"
                    key={p}
                    onClick={() => setPlan(p)}
                    className={`py-3 rounded-xl text-sm font-bold border transition ${
                      plan === p
                        ? 'border-rose-500 bg-rose-600/20 text-white'
                        : 'border-white/10 bg-white/5 text-slate-400'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase text-slate-400 block mb-2">Billing Cycle</label>
              <select
                value={billingCycle}
                onChange={(e) => setBillingCycle(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#111827] border border-white/10 text-sm text-white"
              >
                {Object.entries(CYCLE_INFO).map(([k, v]) => (
                  <option key={k} value={k}>{v.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase text-slate-400 block mb-2">Payment Method</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'upi', label: 'UPI / QR' },
                  { id: 'card', label: 'Credit / Debit Card' },
                  { id: 'netbanking', label: 'NetBanking' },
                  { id: 'cash', label: 'Pay at Reception' },
                ].map((m) => (
                  <button
                    type="button"
                    key={m.id}
                    onClick={() => setPaymentMethod(m.id)}
                    className={`py-3 px-4 rounded-xl text-xs font-bold border text-left transition ${
                      paymentMethod === m.id
                        ? 'border-rose-500 bg-rose-600/20 text-white'
                        : 'border-white/10 bg-white/5 text-slate-400'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-2 glass-card rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase mb-4">
                <CreditCard className="w-4 h-4" /> Order Summary
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-slate-300">
                  <span>Plan</span>
                  <span className="font-bold text-white">{plan}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Cycle</span>
                  <span className="font-semibold text-white capitalize">{billingCycle}</span>
                </div>
                <div className="border-t border-white/10 pt-3 flex justify-between items-baseline">
                  <span className="font-semibold text-white">Total Due</span>
                  <span className="text-2xl font-black text-white">₹{amount.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <button
                type="submit"
                disabled={processing}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-600 to-orange-500 text-white font-bold text-sm shadow-glow flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <CheckCircle2 className="w-4 h-4" />
                {processing ? 'Processing...' : `Pay ₹${amount.toLocaleString('en-IN')}`}
              </button>
              <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-lime-400" /> Instant invoice & Member sync
              </p>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};

export default PaymentPage;