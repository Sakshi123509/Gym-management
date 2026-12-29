// import React from 'react';
// import { motion } from 'framer-motion';
// import { Target, Users, Zap, Shield, ArrowRight, Dumbbell } from 'lucide-react';
// import { Link } from 'react-router-dom';

// const AboutUs = () => {
//   const fadeUp = {
//     hidden: { opacity: 0, y: 30 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
//   };

//   const staggerContainer = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: { staggerChildren: 0.2 }
//     }
//   };

//   const coreValues = [
//     {
//       icon: Target,
//       title: "Unrelenting Focus",
//       description: "We strip away the distractions. No gimmicks, just top-tier equipment and the environment you need to hit your goals."
//     },
//     {
//       icon: Users,
//       title: "Brotherhood & Sisterhood",
//       description: "IronForge isn't just a gym; it's a community. When you step through our doors, you are surrounded by people pushing you to be better."
//     },
//     {
//       icon: Zap,
//       title: "High-Performance Culture",
//       description: "From our elite personal trainers to our custom nutrition plans, everything is optimized for maximum human performance."
//     },
//     {
//       icon: Shield,
//       title: "Safe & Resilient",
//       description: "Clean facilities, well-maintained iron, and an ego-free zone where everyone respects the work."
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
      
//       {/* 1. HERO SECTION */}
//       <section className="relative pt-32 pb-20 px-4 md:px-8 overflow-hidden">
//         <div 
//           className="absolute inset-0 z-0 bg-cover bg-center opacity-30"
//           style={{ backgroundImage: "url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop')" }}
//         />
//         <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black z-0" />

//         <div className="max-w-7xl mx-auto relative z-10 text-center">
//           <motion.div initial="hidden" animate="visible" variants={fadeUp}>
//             <div className="flex justify-center mb-6">
//               <Dumbbell className="text-red-600" size={56} />
//             </div>
//             <h1 className="text-5xl md:text-7xl font-black italic uppercase tracking-tight mb-6">
//               Forged in <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">Iron.</span><br />
//               Built for Greatness.
//             </h1>
//             <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
//               We didn't build a fitness center. We built a proving ground. IronForge was created for those who are tired of average and are ready to put in the actual work.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* 2. STATS SECTION */}
//       <section className="border-y border-zinc-900 bg-zinc-950/50">
//         <div className="max-w-7xl mx-auto px-4 py-12">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
//             {[
//               { number: "10,000+", label: "Pounds of Iron" },
//               { number: "24/7", label: "Facility Access" },
//               { number: "50+", label: "Elite Trainers" },
//               { number: "100%", label: "Commitment" }
//             ].map((stat, index) => (
//               <motion.div 
//                 key={index}
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 whileInView={{ opacity: 1, scale: 1 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: index * 0.1 }}
//                 className="space-y-2"
//               >
//                 <h3 className="text-3xl md:text-4xl font-black italic text-white">{stat.number}</h3>
//                 <p className="text-xs font-bold tracking-widest uppercase text-zinc-500">{stat.label}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* 3. CORE VALUES GRID */}
//       <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
//         <motion.div 
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, margin: "-100px" }}
//           variants={fadeUp}
//           className="text-center mb-16"
//         >
//           <h2 className="text-3xl md:text-4xl font-black italic uppercase mb-4">Our Philosophy</h2>
//           <p className="text-zinc-400 max-w-2xl mx-auto">We believe in discipline, hard work, and pushing past your perceived limits. This is what makes us different.</p>
//         </motion.div>

//         <motion.div 
//           variants={staggerContainer}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true }}
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
//         >
//           {coreValues.map((value, index) => {
//             const Icon = value.icon;
//             return (
//               <motion.div 
//                 key={index}
//                 variants={fadeUp}
//                 className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-2xl hover:border-red-600/50 hover:bg-zinc-900 transition-all duration-300 group"
//               >
//                 <div className="w-12 h-12 bg-red-950/30 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-red-900/40 transition-all">
//                   <Icon className="text-red-500" size={24} />
//                 </div>
//                 <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
//                 <p className="text-sm text-zinc-400 leading-relaxed">
//                   {value.description}
//                 </p>
//               </motion.div>
//             );
//           })}
//         </motion.div>
//       </section>

//       {/* 4. CALL TO ACTION */}
//       <section className="py-24 px-4 relative overflow-hidden">
//         <div className="absolute inset-0 bg-red-900/10 z-0" />
//         <div className="max-w-4xl mx-auto relative z-10 text-center bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 p-12 rounded-3xl">
//           <h2 className="text-3xl md:text-5xl font-black italic uppercase mb-6">Stop Waiting. Start Forging.</h2>
//           <p className="text-zinc-400 mb-8 max-w-xl mx-auto">
//             Your goals aren't going to achieve themselves. Join IronForge today and get access to the best equipment and community in the city.
//           </p>
//           <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
//             <Link 
//               to="/register" 
//               className="w-full sm:w-auto flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold uppercase tracking-wider transition-colors"
//             >
//               Join The Forge <ArrowRight size={20} />
//             </Link>
//             <Link 
//               to="/login" 
//               className="w-full sm:w-auto flex items-center justify-center gap-2 bg-transparent border border-zinc-700 hover:bg-zinc-800 text-white px-8 py-4 rounded-lg font-bold uppercase tracking-wider transition-colors"
//             >
//               Member Login
//             </Link>
//           </div>
//         </div>
//       </section>

//     </div>
//   );
// };

// export default AboutUs;


import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Users, Dumbbell, Shield, Flame } from 'lucide-react';
import toast from 'react-hot-toast';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import publicService from '../services/publicservice';
import fitnessService from '../services/fitnessService';
import useAuth from '../hooks/useAuth';
import { SkeletonTable } from "../components/ui/skeleton"

const EQUIPMENT_SHOWCASE = [
  { zone: 'Power & Olympic', items: 'Eleiko IWF Barbells, Squat Racks, Calibrated Plates, Deadlift Platforms' },
  { zone: 'Selectorized & Plate-Loaded', items: 'Hammer Strength Chest/Row, Pendulum Squat, Cable Functional Trainers' },
  { zone: 'Conditioning Turf', items: '30m Sprint Turf, Prowler Sleds, SkiErgs, Concept2 Rowers, Assault AirBikes' },
  { zone: 'Recovery Suite', items: 'Infrared Sauna, Cold Plunge (4°C), Percussive & Normatec Recovery' },
];

const AboutUs = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const { isAuthenticated } = useAuth();

  const loadClasses = async () => {
    setLoading(true);
    try {
      const list = await publicService.getPublicClasses();
      setClasses(list);
    } catch {
      toast.error('Could not load class schedule');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClasses();
  }, []);

  const handleBookToggle = async (cls) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to book a class');
      return;
    }
    try {
      if (cls.isBooked) {
        const updated = await fitnessService.cancelClassBooking(cls._id);
        setClasses((prev) => prev.map((c) => (c._id === cls._id ? updated : c)));
        toast.success('Class booking cancelled');
      } else {
        const updated = await fitnessService.bookClass(cls._id);
        setClasses((prev) => prev.map((c) => (c._id === cls._id ? updated : c)));
        toast.success(`Booked ${cls.title}!`);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking action failed');
    }
  };

  const categories = ['All', 'HIIT', 'Strength', 'Yoga', 'Cardio', 'CrossFit', 'Mobility'];
  const filtered = categoryFilter === 'All' ? classes : classes.filter((c) => c.category === categoryFilter);

  return (
    <div className="min-h-screen bg-[#0B0F19]">
      <Navbar />
      <main className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Story */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-rose-500">Our Philosophy</span>
            <h1 className="text-4xl sm:text-5xl font-black text-white mt-2">
              Engineered for <span className="text-gradient">Discipline</span> & Longevity
            </h1>
            <p className="text-slate-400 mt-5 leading-relaxed">
              Founded in 2019, IronForge was built to eliminate crowded commercial gym compromises. We combine competition-grade strength hardware, evidence-based nutrition, and unified digital tracking so every rep counts.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { icon: Dumbbell, label: '80+ Machines' },
                { icon: Shield, label: 'Certified Staff' },
                { icon: Flame, label: 'Recovery Zone' },
              ].map((b) => (
                <div key={b.label} className="glass-card rounded-xl p-4 text-center">
                  <b.icon className="w-6 h-6 text-rose-500 mx-auto mb-2" />
                  <p className="text-xs font-semibold text-white">{b.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=900&q=80"
              alt="IronForge Floor"
              className="w-full h-[380px] object-cover"
            />
          </div>
        </motion.section>

        {/* Equipment Showcase */}
        <section>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">Facility & Equipment Zones</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EQUIPMENT_SHOWCASE.map((eq) => (
              <div key={eq.zone} className="glass-card rounded-2xl p-6">
                <h3 className="text-base font-bold text-rose-400">{eq.zone}</h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">{eq.items}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Live Class Timetable */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Interactive Class Timetable</h2>
              <p className="text-sm text-slate-400 mt-1">Live schedule synced from IronForge studio operations</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition ${
                    categoryFilter === cat
                      ? 'bg-rose-600 text-white'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <SkeletonTable rows={4} />
          ) : filtered.length === 0 ? (
            <div className="glass-card rounded-2xl p-10 text-center text-slate-400">
              No scheduled classes found in this category yet.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((cls) => (
                <div key={cls._id} className="glass-card rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2.5 py-1 rounded-lg bg-rose-500/15 text-rose-400 text-xs font-bold">
                        {cls.category}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" /> {cls.spotsLeft} spots left
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{cls.title}</h3>
                    <p className="text-sm text-slate-400 mt-1">Coach: {cls.instructor}</p>
                    <div className="mt-4 space-y-1.5 text-xs text-slate-300">
                      <p className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-orange-400" />
                        {new Date(cls.scheduleTime).toLocaleDateString('en-IN', {
                          weekday: 'short',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-orange-400" />
                        {new Date(cls.scheduleTime).toLocaleTimeString('en-IN', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}{' '}
                        ({cls.durationMins} mins)
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-orange-400" /> {cls.location}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleBookToggle(cls)}
                    disabled={!cls.isBooked && cls.spotsLeft <= 0}
                    className={`mt-5 w-full py-2.5 rounded-xl text-xs font-bold transition ${
                      cls.isBooked
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : cls.spotsLeft <= 0
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-rose-600 to-orange-500 text-white'
                    }`}
                  >
                    {cls.isBooked ? 'Booked (Click to Cancel)' : cls.spotsLeft <= 0 ? 'Class Full' : 'Reserve Spot'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutUs;