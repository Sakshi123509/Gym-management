
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, MapPin, Phone, Mail } from 'lucide-react';
import toast from 'react-hot-toast';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import publicService from '../services/publicservice';

const ContactTrialPage = () => {
  const location = useLocation();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    interestedPlan: 'Gold',
    trialDate: '',
    notes: location.state?.notes || '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error('Please enter your name and phone number');
      return;
    }
    setSubmitting(true);
    try {
      await publicService.submitFreeTrialLead(form);
      setSubmitted(true);
      toast.success('Free trial booked! Our front desk will contact you shortly.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit inquiry');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F19]">
      <Navbar />
      <main className="pt-28 pb-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <span className="text-xs font-bold uppercase tracking-widest text-rose-500">1-Day Pass</span>
          <h1 className="text-4xl font-black text-white mt-2">Claim Your Free Trial Session</h1>
          <p className="text-slate-400 mt-4 leading-relaxed">
            Experience our Olympic lifting floor, meet a coach, and get a complimentary InBody assessment before committing.
          </p>

          <div className="mt-8 space-y-4">
            {[
              { icon: MapPin, title: 'Flagship Club', val: '100 Feet Road, Indiranagar, Bengaluru' },
              { icon: Phone, title: 'Front Desk', val: '+91 98765 43210' },
              { icon: Mail, title: 'Support', val: 'hello@ironforge.fit' },
            ].map((item) => (
              <div key={item.title} className="glass-card rounded-2xl p-4 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-rose-600/20 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-rose-500" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">{item.title}</p>
                  <p className="text-sm font-semibold text-white">{item.val}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-3xl p-8">
          {submitted ? (
            <div className="text-center py-10">
              <CheckCircle2 className="w-16 h-16 text-lime-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-white">Trial Pass Reserved!</h2>
              <p className="text-sm text-slate-400 mt-2">
                We’ve logged your request in our CRM. Show your phone number at reception upon arrival.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: '', phone: '', email: '', interestedPlan: 'Gold', trialDate: '', notes: '' });
                }}
                className="mt-6 px-6 py-2.5 rounded-xl bg-white/10 text-sm font-semibold text-white"
              >
                Book Another Visit
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-xl font-bold text-white mb-2">Book Your Visit</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Full Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:border-rose-500 focus:outline-none"
                    placeholder="Arjun Verma"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Phone Number *</label>
                  <input
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:border-rose-500 focus:outline-none"
                    placeholder="+91 98765 00000"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:border-rose-500 focus:outline-none"
                    placeholder="arjun@email.com"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Preferred Plan</label>
                  <select
                    value={form.interestedPlan}
                    onChange={(e) => setForm({ ...form, interestedPlan: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#111827] border border-white/10 text-sm text-white focus:border-rose-500 focus:outline-none"
                  >
                    <option value="Silver">Silver</option>
                    <option value="Gold">Gold</option>
                    <option value="Platinum">Platinum</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> Preferred Trial Date
                </label>
                <input
                  type="date"
                  value={form.trialDate}
                  onChange={(e) => setForm({ ...form, trialDate: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:border-rose-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Fitness Goal / Notes</label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:border-rose-500 focus:outline-none"
                  placeholder="Fat loss, strength gain, evening batch..."
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-600 to-orange-500 text-white font-bold text-sm shadow-glow disabled:opacity-60"
              >
                {submitting ? 'Submitting...' : 'Confirm Free Trial'}
              </button>
            </form>
          )}
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default ContactTrialPage;