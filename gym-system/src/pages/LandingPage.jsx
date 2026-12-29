// import React from 'react';
// import Navbar from '../components/layout/Navbar';
// import Hero from '../components/features/landing/Hero';
// import Features from '../components/features/landing/Features';
// import DietSection from '../components/features/landing/DietSection';
// import Programs from '../components/features/landing/Programs';
// import Testimonials from '../components/features/landing/Testimonials';
// import CallToAction from '../components/features/landing/CallToAction';
// import Footer from '../components/layout/Footer';

// const LandingPage = () => {
//   return (
//     <div className="bg-black min-h-screen text-white font-sans selection:bg-red-600 selection:text-white">
//       <Navbar />
//       <Hero />
//       <Features />
//       <DietSection />
//       <Programs />
//       <Testimonials />
//       <CallToAction />
//       <Footer />
//     </div>
//   );
// };

// export default LandingPage;



import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Dumbbell,
  Flame,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Star,
  Zap,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import AnimatedCounter from '../components/ui/Animatedcounter';
import publicService from '../services/publicservice';
import useAuth from '../hooks/useAuth';

const FACILITIES = [
  {
    title: 'Olympic Lifting Zone',
    desc: '8 competition-grade Eleiko platforms with calibrated bumper plates and turf sled lanes.',
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
  },
  {
    title: 'Metabolic & HIIT Arena',
    desc: 'Assault bikes, Concept2 rowers, battle ropes, and heart-rate telemetry screens.',
    img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
  },
  {
    title: 'Recovery & Cryo Lounge',
    desc: 'Infrared sauna, cold plunge tubs, compression boots, and sports massage suites.',
    img: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80',
  },
];

const TRANSFORMATIONS = [
  { name: 'Rohan M.', result: '-14 kg in 16 Weeks', plan: 'Gold + Diet Coaching' },
  { name: 'Ananya S.', result: '+6 kg Lean Muscle', plan: 'Platinum PT' },
  { name: 'Vikram K.', result: '210 kg Deadlift PR', plan: 'Strength Hybrid' },
];

const PRICING = [
  {
    name: 'Silver',
    price: 2999,
    tag: 'Essential',
    features: ['Full Gym Floor Access', 'QR Counter Check-In', 'Locker & Shower Access', 'Monthly Body Assessment'],
  },
  {
    name: 'Gold',
    price: 4999,
    tag: 'Most Popular',
    popular: true,
    features: ['Everything in Silver', 'Unlimited Group Classes', 'Custom Diet & Workout Plan', 'Weekly Adherence Reports'],
  },
  {
    name: 'Platinum',
    price: 7999,
    tag: 'Elite Performance',
    features: ['Everything in Gold', '4x Personal Training Sessions', 'Recovery Sauna & Cold Plunge', 'Priority Class Booking'],
  },
];

const LandingPage = () => {
  const [trainers, setTrainers] = useState([]);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    publicService.getPublicTrainers().then((data) => setTrainers(data.slice(0, 3))).catch(() => {});
  }, []);

  const handleSelectPlan = (planName) => {
    if (!isAuthenticated) {
      navigate('/register', { state: { selectedPlan: planName } });
    } else {
      navigate('/payment', { state: { plan: planName } });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F19]">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-32 pb-24 lg:pt-44 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(225,29,72,0.22),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(249,115,22,0.12),transparent_50%)]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-600/15 border border-rose-500/30 text-rose-400 text-xs font-semibold uppercase tracking-wider mb-6">
              <Sparkles className="w-3.5 h-3.5" /> Next-Gen Strength & Conditioning
            </span>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-[1.08]">
              FORGE YOUR <span className="text-gradient">STRONGEST</span> SELF.
            </h1>
            <p className="mt-6 text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed">
              Precision programming, elite coaches, smart QR check-ins, and real-time nutrition & workout tracking—all under one roof.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-orange-500 text-white font-bold text-sm shadow-glow hover:scale-[1.02] transition"
              >
                Book Free Trial <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/plans"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl glass text-white font-semibold text-sm hover:bg-white/10 transition"
              >
                Explore Memberships
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative">
              <img
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=1000&q=80"
                alt="IronForge Athlete"
                className="w-full h-[420px] sm:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 glass rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs text-rose-400 font-semibold uppercase">Live Facility Telemetry</p>
                  <p className="text-sm font-bold text-white">24,000 Sq. Ft. Performance Arena</p>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-lime-500/20 text-lime-400 text-xs font-bold flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" /> Open Now
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ANIMATED STATS */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {[
              { label: 'Active Members', value: 1850, suffix: '+' },
              { label: 'Certified Coaches', value: 24, suffix: '' },
              { label: 'Weekly Group Classes', value: 65, suffix: '+' },
              { label: 'Member Success Rate', value: 96, suffix: '%' },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="glass-card rounded-2xl p-6 text-center"
              >
                <p className="text-3xl sm:text-4xl font-black text-white">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-rose-500">World-Class Zones</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">Built for Serious Results</h2>
            </div>
            <Link to="/about" className="text-sm font-semibold text-rose-400 hover:text-rose-300 flex items-center gap-1">
              View All Facilities & Timetable <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {FACILITIES.map((f, idx) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card rounded-2xl overflow-hidden group hover:border-rose-500/40 transition"
              >
                <div className="h-52 overflow-hidden">
                  <img src={f.img} alt={f.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white">{f.title}</h3>
                  <p className="text-sm text-slate-400 mt-2">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSFORMATION HIGHLIGHTS */}
      <section className="py-20 bg-[#0E1422]/60 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-400">Verified Transformations</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">Real Members. Measurable Grit.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TRANSFORMATIONS.map((t) => (
              <div key={t.name} className="glass-card rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-3">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-400" />)}
                  </div>
                  <p className="text-xl font-bold text-white">{t.result}</p>
                  <p className="text-sm text-slate-400 mt-2">Consistent attendance, custom macro targets, and progressive overload tracked inside IronForge.</p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{t.name}</span>
                  <span className="text-rose-400 font-semibold">{t.plan}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINER HIGHLIGHTS */}
      {trainers.length > 0 && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-rose-500">Coaching Roster</p>
                <h2 className="text-3xl font-extrabold text-white mt-2">Meet Our Head Coaches</h2>
              </div>
              <Link to="/trainers" className="text-sm font-semibold text-rose-400 flex items-center gap-1">
                All Trainers <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {trainers.map((tr) => (
                <div key={tr._id} className="glass-card rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-600 to-orange-500 flex items-center justify-center font-bold text-lg text-white">
                      {tr.name.charAt(0)}
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-400 text-xs font-bold">
                      ★ {Number(tr.rating || 5).toFixed(1)}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{tr.name}</h3>
                  <p className="text-sm text-rose-400 font-medium">{tr.specialty}</p>
                  <p className="text-xs text-slate-400 mt-3">{tr.schedule}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PRICING */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-rose-500">Membership Tiers</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">Simple, Transparent Pricing</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PRICING.map((plan) => (
              <motion.div
                key={plan.name}
                whileHover={{ y: -6 }}
                className={`rounded-3xl p-8 flex flex-col justify-between relative ${
                  plan.popular
                    ? 'bg-gradient-to-b from-rose-600/20 to-[#111827] border-2 border-rose-500 shadow-glow'
                    : 'glass-card'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-rose-600 to-orange-500 text-xs font-bold text-white">
                    {plan.tag}
                  </span>
                )}
                <div>
                  <p className="text-sm font-semibold text-slate-400">{plan.tag}</p>
                  <h3 className="text-2xl font-extrabold text-white mt-1">{plan.name}</h3>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-4xl font-black text-white">₹{plan.price.toLocaleString('en-IN')}</span>
                    <span className="text-sm text-slate-400">/month</span>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5 text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleSelectPlan(plan.name)}
                  className={`mt-8 w-full py-3.5 rounded-xl font-bold text-sm transition ${
                    plan.popular
                      ? 'bg-gradient-to-r from-rose-600 to-orange-500 text-white shadow-glow'
                      : 'bg-white/10 hover:bg-white/15 text-white'
                  }`}
                >
                  Choose {plan.name}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;