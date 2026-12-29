
import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import Modal from '../components/ui/Modal';
import adminService from '../services/adminService';

const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const PlanEditorModal = ({ member, open, onClose, onSaved }) => {
  const [tab, setTab] = useState('diet');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dietPlan, setDietPlan] = useState([]);
  const [workoutSchedule, setWorkoutSchedule] = useState([]);
  const [selectedDay, setSelectedDay] = useState('Monday');

  useEffect(() => {
    if (!open || !member) return;
    setLoading(true);
    adminService
      .getMemberPlan(member._id)
      .then((res) => {
        setDietPlan(res.dietPlan || []);
        setWorkoutSchedule(res.workoutSchedule || []);
      })
      .catch(() => toast.error('Failed to load member plan'))
      .finally(() => setLoading(false));
  }, [open, member]);

  const addMeal = () => {
    setDietPlan((prev) => [
      ...prev,
      { mealTime: 'Breakfast', time: '08:00 AM', title: '', calories: 400, protein: 30, carbs: 40, fats: 10, notes: '' },
    ]);
  };

  const updateMeal = (idx, field, val) => {
    setDietPlan((prev) => prev.map((m, i) => (i === idx ? { ...m, [field]: val } : m)));
  };

  const removeMeal = (idx) => {
    setDietPlan((prev) => prev.filter((_, i) => i !== idx));
  };

  const currentDayObj = workoutSchedule.find((d) => d.day === selectedDay) || {
    day: selectedDay,
    focus: 'Rest Day',
    exercises: [],
  };

  const updateDayFocus = (focus) => {
    setWorkoutSchedule((prev) => prev.map((d) => (d.day === selectedDay ? { ...d, focus } : d)));
  };

  const addExercise = () => {
    setWorkoutSchedule((prev) =>
      prev.map((d) =>
        d.day === selectedDay
          ? { ...d, exercises: [...(d.exercises || []), { name: '', sets: '3x10', notes: '' }] }
          : d
      )
    );
  };

  const updateExercise = (idx, field, val) => {
    setWorkoutSchedule((prev) =>
      prev.map((d) =>
        d.day === selectedDay
          ? {
              ...d,
              exercises: d.exercises.map((ex, i) => (i === idx ? { ...ex, [field]: val } : ex)),
            }
          : d
      )
    );
  };

  const removeExercise = (idx) => {
    setWorkoutSchedule((prev) =>
      prev.map((d) =>
        d.day === selectedDay ? { ...d, exercises: d.exercises.filter((_, i) => i !== idx) } : d
      )
    );
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (tab === 'diet') {
        await adminService.updateMemberDiet(member._id, dietPlan);
        toast.success('Diet plan saved!');
      } else {
        await adminService.updateMemberWorkout(member._id, workoutSchedule);
        toast.success('7-day workout schedule saved!');
      }
      if (onSaved) onSaved();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={`Plan Builder — ${member?.name || ''}`} maxWidth="max-w-3xl">
      <div className="flex gap-2 mb-5">
        {['diet', 'workout'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase ${
              tab === t ? 'bg-rose-600 text-white' : 'bg-white/5 text-slate-300'
            }`}
          >
            {t === 'diet' ? 'Diet Plan' : '7-Day Workout'}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="py-10 text-center text-sm text-slate-400">Loading plan...</div>
      ) : tab === 'diet' ? (
        <div className="space-y-4">
          {dietPlan.map((meal, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <input
                  value={meal.mealTime}
                  onChange={(e) => updateMeal(idx, 'mealTime', e.target.value)}
                  placeholder="Meal (e.g. Breakfast)"
                  className="px-3 py-2 rounded-lg bg-[#0B0F19] border border-white/10 text-xs text-white"
                />
                <input
                  value={meal.time}
                  onChange={(e) => updateMeal(idx, 'time', e.target.value)}
                  placeholder="08:00 AM"
                  className="px-3 py-2 rounded-lg bg-[#0B0F19] border border-white/10 text-xs text-white"
                />
                <input
                  value={meal.title}
                  onChange={(e) => updateMeal(idx, 'title', e.target.value)}
                  placeholder="Meal title *"
                  className="col-span-2 px-3 py-2 rounded-lg bg-[#0B0F19] border border-white/10 text-xs text-white"
                />
              </div>
              <div className="grid grid-cols-4 gap-2 items-center">
                <input
                  type="number"
                  value={meal.calories}
                  onChange={(e) => updateMeal(idx, 'calories', e.target.value)}
                  placeholder="kcal"
                  className="px-3 py-2 rounded-lg bg-[#0B0F19] border border-white/10 text-xs text-white"
                />
                <input
                  type="number"
                  value={meal.protein}
                  onChange={(e) => updateMeal(idx, 'protein', e.target.value)}
                  placeholder="Protein (g)"
                  className="px-3 py-2 rounded-lg bg-[#0B0F19] border border-white/10 text-xs text-white"
                />
                <input
                  type="number"
                  value={meal.carbs}
                  onChange={(e) => updateMeal(idx, 'carbs', e.target.value)}
                  placeholder="Carbs (g)"
                  className="px-3 py-2 rounded-lg bg-[#0B0F19] border border-white/10 text-xs text-white"
                />
                <button
                  onClick={() => removeMeal(idx)}
                  className="justify-self-end p-2 rounded-lg text-rose-400 hover:bg-rose-500/10"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
          <button
            onClick={addMeal}
            className="w-full py-2.5 rounded-xl border border-dashed border-white/20 text-xs font-semibold text-slate-300 hover:border-rose-500 flex items-center justify-center gap-1.5"
          >
            <Plus className="w-4 h-4" /> Add Meal Item
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {WEEK_DAYS.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  selectedDay === day ? 'bg-orange-500 text-white' : 'bg-white/5 text-slate-400'
                }`}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>

          <div>
            <label className="text-xs text-slate-400 block mb-1">{selectedDay} Focus</label>
            <input
              value={currentDayObj.focus}
              onChange={(e) => updateDayFocus(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-white"
            />
          </div>

          <div className="space-y-2">
            {(currentDayObj.exercises || []).map((ex, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                <input
                  value={ex.name}
                  onChange={(e) => updateExercise(idx, 'name', e.target.value)}
                  placeholder="Exercise name"
                  className="col-span-6 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-white"
                />
                <input
                  value={ex.sets}
                  onChange={(e) => updateExercise(idx, 'sets', e.target.value)}
                  placeholder="3x10"
                  className="col-span-3 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-white"
                />
                <input
                  value={ex.notes}
                  onChange={(e) => updateExercise(idx, 'notes', e.target.value)}
                  placeholder="Notes"
                  className="col-span-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-white"
                />
                <button
                  onClick={() => removeExercise(idx)}
                  className="col-span-1 p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            <button
              onClick={addExercise}
              className="w-full py-2.5 rounded-xl border border-dashed border-white/20 text-xs font-semibold text-slate-300 flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add Exercise to {selectedDay}
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 pt-4 border-t border-white/10 flex justify-end gap-3">
        <button onClick={onClose} className="px-4 py-2 rounded-xl bg-white/5 text-xs font-semibold text-slate-300">
          Close
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-5 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-orange-500 text-xs font-bold text-white flex items-center gap-1.5"
        >
          <Save className="w-4 h-4" /> {saving ? 'Saving...' : `Save ${tab === 'diet' ? 'Diet' : 'Workout'}`}
        </button>
      </div>
    </Modal>
  );
};

export default PlanEditorModal;