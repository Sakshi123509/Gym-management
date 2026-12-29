
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Clock, Users, Search, ArrowRight } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import publicService from '../services/publicservice';
import { SkeletonCard } from "../components/ui/skeleton"

const TrainersPage = () => {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('All');

  useEffect(() => {
    publicService
      .getPublicTrainers()
      .then(setTrainers)
      .catch(() => setTrainers([]))
      .finally(() => setLoading(false));
  }, []);

  const specialties = ['All', ...Array.from(new Set(trainers.map((t) => t.specialty).filter(Boolean)))];

  const filtered = trainers.filter((t) => {
    const matchSpec = specialtyFilter === 'All' || t.specialty === specialtyFilter;
    const matchSearch =
      !search.trim() ||
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.specialty.toLowerCase().includes(search.toLowerCase());
    return matchSpec && matchSearch;
  });

  return (
    <div className="min-h-screen bg-[#0B0F19]">
      <Navbar />
      <main className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-500">Coaching Team</span>
          <h1 className="text-4xl font-black text-white mt-2">Certified Performance Trainers</h1>
          <p className="text-slate-400 mt-3">
            Filter by specialty to find the right coach for strength, hypertrophy, conditioning, or mobility.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 justify-between mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search coach or specialty..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-rose-500"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {specialties.map((spec) => (
              <button
                key={spec}
                onClick={() => setSpecialtyFilter(spec)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                  specialtyFilter === spec
                    ? 'bg-rose-600 text-white'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <SkeletonCard key={i} className="h-56" />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center text-slate-400">
            No trainers match your current filter.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((tr, i) => (
              <motion.div
                key={tr._id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-600 to-orange-500 flex items-center justify-center text-xl font-black text-white">
                      {tr.name.charAt(0)}
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        tr.status === 'Active'
                          ? 'bg-lime-500/15 text-lime-400'
                          : 'bg-amber-500/15 text-amber-400'
                      }`}
                    >
                      {tr.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mt-4">{tr.name}</h3>
                  <p className="text-sm text-rose-400 font-semibold">{tr.specialty}</p>

                  <div className="mt-4 space-y-2 text-xs text-slate-300">
                    <p className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      {Number(tr.rating || 5).toFixed(1)} Athlete Rating
                    </p>
                    <p className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-slate-400" />
                      {tr.activeClients || 0} Active PT Clients
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-slate-400" />
                      {tr.schedule}
                    </p>
                  </div>
                </div>

                <Link
                  to="/contact"
                  state={{ notes: `Interested in Personal Training with ${tr.name} (${tr.specialty})` }}
                  className="mt-6 w-full py-3 rounded-xl bg-white/10 hover:bg-rose-600 text-white text-xs font-bold flex items-center justify-center gap-2 transition"
                >
                  Book Consultation <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default TrainersPage;