import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useAuth } from '../contexts/AuthContext';
import { customHabitsAPI } from '../lib/customHabits';
import { ArrowLeft, Plus, Edit, Trash2, ToggleLeft, ToggleRight, Target, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CustomHabits() {
  const { user } = useAuth();
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: ''
  });

  useEffect(() => {
    loadCustomHabits();
  }, [user]);

  const loadCustomHabits = async () => {
    try {
      const userHabits = await customHabitsAPI.getCustomHabits(user.id);
      setHabits(userHabits);
    } catch (error) {
      console.error('Error loading custom habits:', error);
      toast.error('Failed to load custom habits');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      toast.error('Please enter a habit name');
      return;
    }

    try {
      let result;
      if (editingHabit) {
        result = await customHabitsAPI.updateCustomHabit(user.id, editingHabit.id, formData);
      } else {
        result = await customHabitsAPI.createCustomHabit(user.id, formData);
      }

      if (result.success) {
        toast.success(editingHabit ? 'Habit updated!' : 'Habit created!');
        await loadCustomHabits();
        resetForm();
      } else {
        toast.error(result.error || 'Failed to save habit');
      }
    } catch (error) {
      console.error('Error saving habit:', error);
      toast.error('An error occurred while saving the habit');
    }
  };

  const handleEdit = (habit) => {
    setEditingHabit(habit);
    setFormData({
      name: habit.name,
      description: habit.description || ''
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (habitId) => {
    if (!confirm('Are you sure you want to delete this habit? This will also remove all progress data.')) {
      return;
    }

    try {
      const result = await customHabitsAPI.deleteCustomHabit(user.id, habitId);
      if (result.success) {
        toast.success('Habit deleted');
        await loadCustomHabits();
      } else {
        toast.error(result.error || 'Failed to delete habit');
      }
    } catch (error) {
      console.error('Error deleting habit:', error);
      toast.error('An error occurred while deleting the habit');
    }
  };

  const handleToggleStatus = async (habitId) => {
    try {
      const result = await customHabitsAPI.toggleHabitStatus(user.id, habitId);
      if (result.success) {
        toast.success(result.habit.is_active ? 'Habit activated' : 'Habit deactivated');
        await loadCustomHabits();
      } else {
        toast.error(result.error || 'Failed to update habit status');
      }
    } catch (error) {
      console.error('Error toggling habit status:', error);
      toast.error('An error occurred while updating the habit');
    }
  };

  const resetForm = () => {
    setFormData({ name: '', description: '' });
    setEditingHabit(null);
    setIsDialogOpen(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="text-purple-300">Loading your custom habits...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <Link to="/dashboard">
            <Button variant="ghost" className="text-slate-400 hover:text-white">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button
                onClick={() => resetForm()}
                className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Custom Habit
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-800 border-slate-700 text-white">
              <DialogHeader>
                <DialogTitle className="flex items-center">
                  <Target className="w-5 h-5 mr-2 text-purple-400" />
                  {editingHabit ? 'Edit Custom Habit' : 'Create Custom Habit'}
                </DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Habit Name *
                  </label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., Read 20 pages, Drink green tea, Practice guitar"
                    className="bg-slate-700/50 border-slate-600 text-slate-100 placeholder:text-slate-400"
                    maxLength={255}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Description (Optional)
                  </label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Why is this habit important to you?"
                    className="bg-slate-700/50 border-slate-600 text-slate-100 placeholder:text-slate-400"
                    rows={3}
                  />
                </div>
                <div className="flex gap-2 pt-4">
                  <Button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700"
                  >
                    {editingHabit ? 'Update Habit' : 'Create Habit'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={resetForm}
                    className="border-slate-600 text-slate-300 hover:bg-slate-700"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
            Custom Habits
          </h1>
          <p className="text-slate-400">Personalize your challenge with habits that matter to you</p>
        </motion.div>

        {/* Habits List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          {habits.length === 0 ? (
            <Card className="bg-slate-800/50 border-slate-700">
              <CardContent className="p-8 text-center">
                <Sparkles className="w-12 h-12 mx-auto mb-4 text-purple-400" />
                <h3 className="text-xl font-semibold text-white mb-2">No Custom Habits Yet</h3>
                <p className="text-slate-400 mb-4">
                  Create personalized habits to complement the core AnsuryX Challenge habits.
                </p>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button
                      onClick={() => resetForm()}
                      className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Create Your First Custom Habit
                    </Button>
                  </DialogTrigger>
                </Dialog>
              </CardContent>
            </Card>
          ) : (
            habits.map((habit, index) => (
              <motion.div
                key={habit.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Card className={`border-slate-700 ${
                  habit.is_active 
                    ? 'bg-slate-800/50' 
                    : 'bg-slate-800/30 opacity-60'
                }`}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Target className="w-5 h-5 mr-2 text-purple-400" />
                        <span className="text-white">{habit.name}</span>
                        {!habit.is_active && (
                          <span className="ml-2 px-2 py-1 text-xs bg-slate-600 text-slate-300 rounded">
                            Inactive
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleToggleStatus(habit.id)}
                          className="text-slate-400 hover:text-white"
                        >
                          {habit.is_active ? (
                            <ToggleRight className="w-4 h-4" />
                          ) : (
                            <ToggleLeft className="w-4 h-4" />
                          )}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEdit(habit)}
                          className="text-slate-400 hover:text-white"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(habit.id)}
                          className="text-slate-400 hover:text-red-400"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  {habit.description && (
                    <CardContent>
                      <p className="text-slate-300">{habit.description}</p>
                      <p className="text-xs text-slate-500 mt-2">
                        Created {new Date(habit.created_at).toLocaleDateString()}
                      </p>
                    </CardContent>
                  )}
                </Card>
              </motion.div>
            ))
          )}
        </motion.div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <Card className="bg-gradient-to-r from-purple-900/30 to-cyan-900/30 border-purple-500/30">
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center">
                <Sparkles className="w-5 h-5 mr-2 text-purple-400" />
                Tips for Creating Effective Custom Habits
              </h3>
              <ul className="text-slate-300 space-y-2 text-sm">
                <li>• Make habits specific and measurable (e.g., "Read 10 pages" vs "Read more")</li>
                <li>• Start small and build consistency before increasing difficulty</li>
                <li>• Choose habits that align with your personal goals and values</li>
                <li>• Use the description field to remind yourself why this habit matters</li>
                <li>• You can deactivate habits temporarily without losing progress data</li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

