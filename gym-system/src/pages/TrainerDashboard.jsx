import React, { useEffect, useState } from 'react';
import { Users, Calendar, Dumbbell, Plus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import DashboardLayout from '../components/layout/DashboardLayout';
import PlanEditorModal from './PlanEditorModal';
import adminService from '../services/adminService';
import fitnessService from '../services/fitnessService';
import { SkeletonTable } from '../components/ui/skeleton'

const NAV = [
  { id: 'members', label: 'Assigned Members', icon: Users },
  { id: 'schedule', label: 'Class Schedule', icon: Calendar },
];

const TrainerDashboard = () => {
  const [tab, setTab] = useState('members');
  const [members, setMembers] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editingMember, setEditingMember] = useState(null);
  const [newClass, setNewClass] = useState({
    title: '',
    instructor: '',
    category: 'Strength',
    scheduleTime: '',
    capacity: 20,
    location: 'Main Studio',
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const [mRes, cRes] = await Promise.all([
        adminService.getMembers({ search }),
        fitnessService.getClasses(),
      ]);
      setMembers(mRes.members || []);
      setClasses(cRes || []);
    } catch {
      toast.error('Failed to load trainer workspace');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [search]);

  const handleCreateClass = async (e) => {
    e.preventDefault();
    try {
      const created = await fitnessService.createClass(newClass);
      setClasses((prev) => [...prev, created]);
      setNewClass({ title: '', instructor: '', category: 'Strength', scheduleTime: '', capacity: 20, location: 'Main Studio' });
      toast.success('Class scheduled');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not create class');
    }
  };

  return (
    <DashboardLayout
      title="Coach Workspace"
      subtitle="Manage member programming & studio classes"
      navItems={NAV}
      activeTab={tab}
      setActiveTab={setTab}
    >
      {tab === 'members' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            <h2 className="text-xl font-bold text-white">Gym Members ({members.length})</h2>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search member..."
              className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white sm:w-72"
            />
          </div>

          {loading ? (
            <SkeletonTable />
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {members.map((m) => (
                <div key={m._id} className="glass-card rounded-2xl p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-white">{m.name}</h3>
                        <p className="text-xs text-slate-400">{m.memberCode} · {m.plan}</p>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[11px] bg-lime-500/15 text-lime-400">
                        {m.membershipStatus}
                      </span>
                    </div>
                    <div className="mt-4 flex gap-3 text-xs text-slate-300">
                      <span>Diet Items: <b>{m.dietCount || 0}</b></span>
                      <span>Exercises: <b>{m.workoutExerciseCount || 0}</b></span>
                    </div>
                  </div>
                  <button
                    onClick={() => setEditingMember(m)}
                    className="mt-4 w-full py-2.5 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-400 hover:text-white text-xs font-bold flex items-center justify-center gap-2 transition"
                  >
                    <Dumbbell className="w-4 h-4" /> Edit Workout & Diet Plan
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'schedule' && (
        <div className="grid lg:grid-cols-3 gap-6">
          <form onSubmit={handleCreateClass} className="glass-card rounded-2xl p-6 space-y-3 h-fit">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-rose-500" /> Schedule New Class
            </h3>
            <input
              required
              value={newClass.title}
              onChange={(e) => setNewClass({ ...newClass, title: e.target.value })}
              placeholder="Class Title (e.g. HIIT Burn)"
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white"
            />
            <input
              required
              value={newClass.instructor}
              onChange={(e) => setNewClass({ ...newClass, instructor: e.target.value })}
              placeholder="Instructor Name"
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white"
            />
            <select
              value={newClass.category}
              onChange={(e) => setNewClass({ ...newClass, category: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-[#111827] border border-white/10 text-xs text-white"
            >
              {['HIIT', 'Strength', 'Yoga', 'Cardio', 'CrossFit', 'Mobility'].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              required
              type="datetime-local"
              value={newClass.scheduleTime}
              onChange={(e) => setNewClass({ ...newClass, scheduleTime: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white"
            />
            <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-orange-500 text-xs font-bold text-white">
              Publish Class
            </button>
          </form>

          <div className="lg:col-span-2 space-y-3">
            {classes.map((cls) => (
              <div key={cls._id} className="glass-card rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-rose-400">{cls.category}</span>
                  <h4 className="font-bold text-white">{cls.title}</h4>
                  <p className="text-xs text-slate-400">
                    {cls.instructor} · {new Date(cls.scheduleTime).toLocaleString('en-IN')} · {cls.bookedCount}/{cls.capacity} booked
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <PlanEditorModal
        member={editingMember}
        open={Boolean(editingMember)}
        onClose={() => setEditingMember(null)}
        onSaved={loadData}
      />
    </DashboardLayout>
  );
};

export default TrainerDashboard;