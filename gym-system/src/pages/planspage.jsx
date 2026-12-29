
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Minus } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import useAuth from '../hooks/useAuth';

const CYCLES = [
  { id: 'monthly', label: 'Monthly', multiplier: 1, discount: 0 },
  { id: 'quarterly', label: 'Quarterly (Save 10%)', multiplier: 3, discount: 0.1 },
  { id: 'annual', label: 'Annual (Save 20%)', multiplier: 12, discount: 0.2 },
];

const PLANS = [
  { name: 'Silver', base: 2999, desc: 'Foundational gym floor & QR check-in access' },
  { name: 'Gold', base: 4999, desc: 'Full classes + tailored diet & workout app tracking', popular: true },
  { name: 'Platinum', base: 7999, desc: 'All-access + 1-on-1 PT & recovery suite' },
];

const COMPARISON = [
  { feature: '24/7 Strength & Cardio Floor', silver: true, gold: true, platinum: true },
  { feature: 'QR Counter Attendance & Streaks', silver: true, gold: true, platinum: true },
  { feature: 'Unlimited Group Classes (HIIT, Yoga)', silver: false, gold: true, platinum: true },
  { feature: 'Coach-Assigned Diet & 7-Day Workout Plan', silver: false, gold: true, platinum: true },
  { feature: '4x Monthly 1-on-1 Personal Training', silver: false, gold: false, platinum: true },
  { feature: 'Recovery Sauna & Cold Plunge Suite', silver: false, gold: false, platinum: true },
];

const PlansPage = () => {
  const [cycle, setCycle] = useState('monthly');
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const currentCycle = CYCLES.find((c) => c.id === cycle);

  const calcTotal = (base) =>
    Math.round(base * currentCycle.multiplier * (1 - currentCycle.discount));

  const handleJoin = (planName) => {
    if (!isAuthenticated) {
      navigate('/register', { state: { selectedPlan: planName, billingCycle: cycle } });
    } else {
      navigate('/payment', { state: { plan: planName, billingCycle: cycle } });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F19]">
      <Navbar />
      <main className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-500">Memberships</span>
          <h1 className="text-4xl font-black text-white mt-2">Invest in Your Strength</h1>
          <div className="inline-flex p-1.5 rounded-2xl bg-white/5 border border-white/10 mt-6">
            {CYCLES.map((c) => (
              <button
                key={c.id}
                onClick={() => setCycle(c.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  cycle === c.id ? 'bg-rose-600 text-white shadow-glow' : 'text-slate-400 hover:text-white'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {PLANS.map((p) => {
            const total = calcTotal(p.base);
            return (
              <div
                key={p.name}
                className={`rounded-3xl p-8 flex flex-col justify-between ${
                  p.popular
                    ? 'bg-gradient-to-b from-rose-600/20 to-[#111827] border-2 border-rose-500 shadow-glow'
                    : 'glass-card'
                }`}
              >
                <div>
                  <h3 className="text-2xl font-extrabold text-white">{p.name}</h3>
                  <p className="text-sm text-slate-400 mt-1">{p.desc}</p>
                  <div className="mt-6">
                    <span className="text-4xl font-black text-white">₹{total.toLocaleString('en-IN')}</span>
                    <span className="text-xs text-slate-400 ml-1">/{cycle}</span>
                  </div>
                </div>
                <button
                  onClick={() => handleJoin(p.name)}
                  className={`mt-8 w-full py-3.5 rounded-xl text-sm font-bold transition ${
                    p.popular
                      ? 'bg-gradient-to-r from-rose-600 to-orange-500 text-white'
                      : 'bg-white/10 hover:bg-white/15 text-white'
                  }`}
                >
                  Select {p.name}
                </button>
              </div>
            );
          })}
        </div>

        {/* Comparison Table */}
        <div className="glass-card rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-white/10">
            <h2 className="text-xl font-bold text-white">Plan Comparison Matrix</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-slate-300">
                <tr>
                  <th className="p-4">Feature</th>
                  <th className="p-4 text-center">Silver</th>
                  <th className="p-4 text-center text-rose-400">Gold</th>
                  <th className="p-4 text-center">Platinum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <td className="p-4 text-slate-200 font-medium">{row.feature}</td>
                    {[row.silver, row.gold, row.platinum].map((val, idx) => (
                      <td key={idx} className="p-4 text-center">
                        {val ? (
                          <Check className="w-5 h-5 text-lime-400 mx-auto" />
                        ) : (
                          <Minus className="w-5 h-5 text-slate-600 mx-auto" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PlansPage;