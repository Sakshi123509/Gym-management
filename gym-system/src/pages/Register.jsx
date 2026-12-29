// import React, { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { User, Mail, Lock, Dumbbell, ArrowRight } from 'lucide-react';
// import useAuth from '../hooks/useAuth';
// import Input from '../components/common/Input';
// import Button from '../components/common/Button';
// import BackButton from '../components/common/BackButton';

// const Register = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: '',
//     confirmPassword: ''
//   });
//   const { register, isLoading, error } = useAuth();
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (formData.password !== formData.confirmPassword) {
//       alert("Passwords do not match!");
//       return;
//     }
    
//     try {
//       await register({ 
//         name: formData.name, 
//         email: formData.email, 
//         password: formData.password 
//       });
//       navigate('/dashboard');
//     } catch (err) {
//       console.error("Registration failed:", err);
//     }
//   };

//   return (
//     <div className="min-h-screen ...">
//         <BackButton />
//     <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
//       {/* Background Decor */}
//       <div 
//         className="absolute inset-0 z-0 bg-cover bg-center opacity-30"
//         style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop')" }}
//       />
//       <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent z-0" />

//       {/* Register Card */}
//       <div className="relative z-10 w-full max-w-md bg-zinc-900/80 backdrop-blur-md border border-zinc-800 p-8 rounded-2xl shadow-2xl">
//         <div className="text-center mb-8">
//           <div className="flex justify-center mb-4">
//              <Dumbbell className="text-red-600" size={48} />
//           </div>
//           <h2 className="text-3xl font-black italic text-white uppercase">Join The Forge</h2>
//           <p className="text-zinc-400 text-sm mt-2">Start your transformation today.</p>
//         </div>

//         {error && (
//           <div className="bg-red-900/20 border border-red-500/50 text-red-500 p-3 rounded-lg text-sm mb-6 text-center animate-pulse">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <Input
//             label="Full Name"
//             name="name"
//             type="text"
//             icon={User}
//             placeholder="John Doe"
//             value={formData.name}
//             onChange={handleChange}
//             required
//           />

//           <Input
//             label="Email Address"
//             name="email"
//             type="email"
//             icon={Mail}
//             placeholder="you@example.com"
//             value={formData.email}
//             onChange={handleChange}
//             required
//           />
          
//           <Input
//             label="Password"
//             name="password"
//             type="password"
//             icon={Lock}
//             placeholder="Create a password"
//             value={formData.password}
//             onChange={handleChange}
//             required
//           />

//           <Input
//             label="Confirm Password"
//             name="confirmPassword"
//             type="password"
//             icon={Lock}
//             placeholder="Confirm password"
//             value={formData.confirmPassword}
//             onChange={handleChange}
//             required
//           />

//           <Button
//             type="submit" 
//             variant="primary" 
//             className="w-full mt-4" 
//             size="lg" 
//             isLoading={isLoading}
//             icon={ArrowRight}
//           >
//             Create Account
//           </Button>
//         </form>

//         <div className="mt-8 text-center text-sm text-zinc-500">
//           Already a member?{' '}
//           <Link to="/login" className="text-white font-bold hover:text-red-500 transition-colors">
//             Sign In
//           </Link>
//         </div>
//       </div>
//     </div>
//     </div>
//   );
// };

// export default Register;



import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flame, User, Mail, Lock, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import useAuth from '../hooks/useAuth';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      await register({ name: form.name.trim(), email: form.email.trim(), password: form.password });
      toast.success('Account created! Welcome to IronForge.');
      if (location.state?.selectedPlan) {
        navigate('/payment', {
          state: { plan: location.state.selectedPlan, billingCycle: location.state.billingCycle },
        });
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] grid lg:grid-cols-2">
      <div className="hidden lg:block relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=1200&q=80"
          alt="Register"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19]/40 to-[#0B0F19]" />
        <div className="absolute bottom-12 left-12 right-12">
          <Link to="/" className="inline-flex items-center gap-2 text-white font-black text-2xl mb-4">
            <Flame className="w-7 h-7 text-rose-500" /> IRONFORGE
          </Link>
          <p className="text-3xl font-extrabold text-white">Start your athletic journey today.</p>
        </div>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md glass-card rounded-3xl p-8">
          <h1 className="text-2xl font-extrabold text-white">Create Member Account</h1>
          <p className="text-sm text-slate-400 mt-1">Track workouts, diet adherence, and check-ins.</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:border-rose-500 focus:outline-none"
                  placeholder="Rohan Mehta"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:border-rose-500 focus:outline-none"
                  placeholder="rohan@email.com"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:border-rose-500 focus:outline-none"
                  placeholder="Min 6 characters"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1">Confirm Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={form.confirmPassword}
                  onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white focus:border-rose-500 focus:outline-none"
                  placeholder="Repeat password"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-600 to-orange-500 text-white font-bold text-sm shadow-glow flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? 'Creating...' : 'Create Account'} <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center text-xs text-slate-400 mt-6">
            Already registered?{' '}
            <Link to="/login" className="text-rose-400 font-semibold hover:underline">
              Sign In
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;