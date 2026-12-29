import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  Users,
  UserCheck,
  QrCode,
  CreditCard,
  Sparkles,
  Plus,
  Trash2,
  RefreshCw,
  Dumbbell,
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from 'recharts';
import toast from 'react-hot-toast';
import DashboardLayout from '../components/layout/DashboardLayout';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import Modal from '../components/ui/Modal';
import PlanEditorModal from './PlanEditorModal';
import adminService from '../services/adminService';
import fitnessService from '../services/fitnessService';

const NAV = [
  { id: 'overview', label: 'Analytics Overview', icon: BarChart3 },
  { id: 'members', label: 'Members CRUD', icon: Users },
  { id: 'trainers', label: 'Trainers', icon: UserCheck },
  { id: 'leads', label: 'Trials & Leads', icon: Sparkles },
  { id: 'attendance', label: 'Attendance Roll', icon: QrCode },
  { id: 'finance', label: 'Billing & Finance', icon: CreditCard },
];

const COLORS = ['#E11D48', '#F97316', '#84CC16', '#38BDF8'];

const AdminDashboard = () => {
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [report, setReport] = useState(null);
  const [members, setMembers] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [leads, setLeads] = useState([]);
  const [attendance, setAttendance] = useState(null);
  const [finance, setFinance] = useState(null);

  const [memberModal, setMemberModal] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', email: '', phone: '', plan: 'Gold', paymentStatus: 'Paid' });
  const [trainerModal, setTrainerModal] = useState(false);
  const [newTrainer, setNewTrainer] = useState({ name: '', specialty: '', phone: '', commission: 15000 });
  const [planMember, setPlanMember] = useState(null);

  const loadTab = async () => {
    try {
      if (tab === 'overview') {
        const [s, r] = await Promise.all([adminService.getDashboardStats(), adminService.getAdminReport('monthly')]);
        setStats(s.stats);
        setReport(r);
      } else if (tab === 'members') {
        const res = await adminService.getMembers();
        setMembers(res.members || []);
      } else if (tab === 'trainers') {
        const res = await adminService.getTrainers();
        setTrainers(res.trainers || []);
      } else if (tab === 'leads') {
        setLeads(await adminService.getLeads());
      } else if (tab === 'attendance') {
        setAttendance(await fitnessService.getAdminAttendance());
      } else if (tab === 'finance') {
        setFinance(await adminService.getFinanceSummary('this_month'));
      }
    } catch {
      toast.error('Failed to load admin data');
    }
  };

  useEffect(() => {
    loadTab();
  }, [tab]);

  const handleAddMember = async (e) => {
    e.preventDefault();
    try {
      await adminService.createMember(newMember);
      toast.success('Member created');
      setMemberModal(false);
      setNewMember({ name: '', email: '', phone: '', plan: 'Gold', paymentStatus: 'Paid' });
      loadTab();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error creating member');
    }
  };

  const handleRenew = async (id) => {
    try {
      await adminService.renewMember(id, { durationMonths: 1 });
      toast.success('Membership renewed (+30 days)');
      loadTab();
    } catch {
      toast.error('Renew failed');
    }
  };

  const handleDeleteMember = async (id) => {
    try {
      await adminService.deleteMember(id);
      toast.success('Member deleted');
      loadTab();
    } catch {
      toast.error('Delete failed');
    }
  };

  const handleAddTrainer = async (e) => {
    e.preventDefault();
    try {
      await adminService.createTrainer(newTrainer);
      toast.success('Trainer added');
      setTrainerModal(false);
      setNewTrainer({ name: '', specialty: '', phone: '', commission: 15000 });
      loadTab();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add trainer');
    }
  };

  const handleConvertLead = async (id) => {
    try {
      await adminService.convertLead(id);
      toast.success('Lead converted to active member!');
      loadTab();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Conversion failed');
    }
  };

  const handleManualCheckIn = async (memberId) => {
    try {
      await fitnessService.checkIn({ memberId });
      toast.success('Check-in recorded');
      loadTab();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Check-in failed');
    }
  };

  return (
    <DashboardLayout
      title="Admin Command Center"
      subtitle="Operations, Revenue Telemetry & Member CRM"
      navItems={NAV}
      activeTab={tab}
      setActiveTab={setTab}
    >
      {tab === 'overview' && stats && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass-card rounded-2xl p-5">
              <p className="text-xs text-slate-400">Monthly Revenue</p>
              <p className="text-2xl font-black text-white mt-1">
                <AnimatedCounter target={stats.monthlyRevenue} prefix="₹" />
              </p>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <p className="text-xs text-slate-400">Active Members</p>
              <p className="text-2xl font-black text-lime-400 mt-1">
                <AnimatedCounter target={stats.activeMembers} />
                <span className="text-xs text-slate-400 font-normal"> / {stats.totalMembers}</span>
              </p>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <p className="text-xs text-slate-400">Active Trainers</p>
              <p className="text-2xl font-black text-white mt-1">
                <AnimatedCounter target={stats.activeTrainers} />
              </p>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <p className="text-xs text-slate-400">New Trial Leads</p>
              <p className="text-2xl font-black text-orange-400 mt-1">
                <AnimatedCounter target={stats.newLeads} />
              </p>
            </div>
          </div>

          {report && (
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-sm font-bold text-white mb-4">Members by Plan</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={report.charts.membersByPlan} dataKey="value" nameKey="name" outerRadius={85} label>
                        {report.charts.membersByPlan.map((_, i) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-sm font-bold text-white mb-4">Revenue by Payment Method</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={report.charts.revenueByMethod}>
                      <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} />
                      <YAxis stroke="#94A3B8" fontSize={12} />
                      <Tooltip />
                      <Bar dataKey="value" fill="#E11D48" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'members' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-white">Members Directory ({members.length})</h2>
            <button
              onClick={() => setMemberModal(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-orange-500 text-xs font-bold text-white flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add Member
            </button>
          </div>
          <div className="glass-card rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/5 text-slate-400">
                <tr>
                  <th className="p-4">Member</th>
                  <th className="p-4">Plan</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Expiry</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {members.map((m) => (
                  <tr key={m._id}>
                    <td className="p-4">
                      <p className="font-bold text-white">{m.name}</p>
                      <p className="text-slate-400">{m.memberCode} · {m.phone || m.email}</p>
                    </td>
                    <td className="p-4 text-slate-200">{m.plan}</td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded bg-lime-500/15 text-lime-400 uppercase">{m.membershipStatus}</span>
                    </td>
                    <td className="p-4 text-slate-400">{new Date(m.endDate).toLocaleDateString('en-IN')}</td>
                    <td className="p-4 flex justify-end gap-2">
                      <button
                        onClick={() => setPlanMember(m)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-orange-400"
                        title="Diet & Workout Plan"
                      >
                        <Dumbbell className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleRenew(m._id)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-lime-400"
                        title="Renew 1 Month"
                      >
                        <RefreshCw className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteMember(m._id)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-rose-500/20 text-rose-400"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'trainers' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-white">Trainers ({trainers.length})</h2>
            <button
              onClick={() => setTrainerModal(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-orange-500 text-xs font-bold text-white flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add Trainer
            </button>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {trainers.map((t) => (
              <div key={t._id} className="glass-card rounded-2xl p-5 flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-white">{t.name}</h3>
                  <p className="text-xs text-rose-400">{t.specialty}</p>
                  <p className="text-xs text-slate-400 mt-2">{t.schedule}</p>
                </div>
                <button
                  onClick={async () => {
                    await adminService.deleteTrainer(t._id);
                    toast.success('Trainer removed');
                    loadTab();
                  }}
                  className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'leads' && (
        <div className="glass-card rounded-2xl overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-white/5 text-slate-400">
              <tr>
                <th className="p-4">Lead</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Plan</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {leads.map((l) => (
                <tr key={l._id}>
                  <td className="p-4 font-bold text-white">{l.name}</td>
                  <td className="p-4 text-slate-300">{l.phone}</td>
                  <td className="p-4 text-slate-300">{l.interestedPlan}</td>
                  <td className="p-4 uppercase text-orange-400 font-bold">{l.status}</td>
                  <td className="p-4 text-right">
                    {l.status !== 'converted' && (
                      <button
                        onClick={() => handleConvertLead(l._id)}
                        className="px-3 py-1.5 rounded-lg bg-lime-500/20 text-lime-400 font-bold"
                      >
                        Convert to Member
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'attendance' && attendance && (
        <div className="space-y-4">
          <div className="glass-card rounded-2xl p-5 flex flex-wrap justify-between items-center gap-4">
            <div>
              <p className="text-xs text-slate-400">Today’s Counter QR Code</p>
              <p className="text-lg font-mono font-bold text-rose-400">{attendance.counterQrValue}</p>
            </div>
            <div className="flex gap-6 text-sm">
              <span>Present: <b className="text-lime-400">{attendance.summary.presentCount}</b></span>
              <span>Absent: <b className="text-slate-300">{attendance.summary.absentCount}</b></span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {attendance.members.map((m) => (
              <div key={m._id} className="glass-card rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="font-bold text-sm text-white">{m.name}</p>
                  <p className="text-xs text-slate-400">{m.memberCode} · {m.plan}</p>
                </div>
                {m.isPresent ? (
                  <span className="px-2.5 py-1 rounded-lg bg-lime-500/20 text-lime-400 text-xs font-bold">Present</span>
                ) : (
                  <button
                    onClick={() => handleManualCheckIn(m.memberId)}
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-rose-600 text-xs font-bold text-white"
                  >
                    Check In
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'finance' && finance && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="glass-card rounded-2xl p-5">
              <p className="text-xs text-slate-400">Monthly Income</p>
              <p className="text-2xl font-black text-lime-400 mt-1">₹{finance.summary.income.toLocaleString('en-IN')}</p>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <p className="text-xs text-slate-400">Expenses</p>
              <p className="text-2xl font-black text-rose-400 mt-1">₹{finance.summary.expense.toLocaleString('en-IN')}</p>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <p className="text-xs text-slate-400">Net Profit</p>
              <p className="text-2xl font-black text-white mt-1">₹{finance.summary.profit.toLocaleString('en-IN')}</p>
            </div>
          </div>

          <div className="glass-card rounded-2xl overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/5 text-slate-400">
                <tr>
                  <th className="p-4">Invoice</th>
                  <th className="p-4">Member</th>
                  <th className="p-4">Plan</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Method</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {finance.transactions.map((tx) => (
                  <tr key={tx._id}>
                    <td className="p-4 font-mono text-white">{tx.id}</td>
                    <td className="p-4 text-slate-200">{tx.name}</td>
                    <td className="p-4 text-slate-300">{tx.plan}</td>
                    <td className="p-4 font-bold text-lime-400">₹{tx.amount}</td>
                    <td className="p-4 text-slate-400">{tx.method}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Member Modal */}
      <Modal open={memberModal} onClose={() => setMemberModal(false)} title="Add New Member">
        <form onSubmit={handleAddMember} className="space-y-3">
          <input
            required
            placeholder="Full Name"
            value={newMember.name}
            onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
          />
          <input
            placeholder="Email"
            value={newMember.email}
            onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
          />
          <input
            placeholder="Phone"
            value={newMember.phone}
            onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
          />
          <select
            value={newMember.plan}
            onChange={(e) => setNewMember({ ...newMember, plan: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-[#111827] border border-white/10 text-sm text-white"
          >
            <option value="Silver">Silver</option>
            <option value="Gold">Gold</option>
            <option value="Platinum">Platinum</option>
          </select>
          <button className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-600 to-orange-500 text-sm font-bold text-white">
            Create Member
          </button>
        </form>
      </Modal>

      {/* Add Trainer Modal */}
      <Modal open={trainerModal} onClose={() => setTrainerModal(false)} title="Add Trainer">
        <form onSubmit={handleAddTrainer} className="space-y-3">
          <input
            required
            placeholder="Trainer Name"
            value={newTrainer.name}
            onChange={(e) => setNewTrainer({ ...newTrainer, name: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
          />
          <input
            required
            placeholder="Specialty (e.g. Strength & Conditioning)"
            value={newTrainer.specialty}
            onChange={(e) => setNewTrainer({ ...newTrainer, specialty: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
          />
          <input
            placeholder="Phone"
            value={newTrainer.phone}
            onChange={(e) => setNewTrainer({ ...newTrainer, phone: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
          />
          <button className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-600 to-orange-500 text-sm font-bold text-white">
            Save Trainer
          </button>
        </form>
      </Modal>

      <PlanEditorModal member={planMember} open={Boolean(planMember)} onClose={() => setPlanMember(null)} />
    </DashboardLayout>
  );
};

export default AdminDashboard;