import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '../contexts/AuthContext';
import { useChallenge } from '../contexts/ChallengeContext';
import { customHabitsAPI, customHabitsProgressAPI } from '../lib/customHabits';
import ThemeToggle from '../components/ThemeToggle';
import { ArrowLeft, User, Mail, Calendar, Trophy, Flame, Target } from 'lucide-react';
import { format } from 'date-fns';

export default function Profile() {
  const { user, signOut } = useAuth();
  const { challengeData, getCurrentStreak } = useChallenge();
  const [editing, setEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.user_metadata?.full_name || '',
    email: user?.email || ''
  });
  const [customHabits, setCustomHabits] = useState([]);
  const [totalCustomHabitsCompleted, setTotalCustomHabitsCompleted] = useState(0);

  useEffect(() => {
    if (user) {
      loadCustomHabitsStats();
    }
  }, [user]);

  const loadCustomHabitsStats = async () => {
    try {
      const habits = await customHabitsAPI.getCustomHabits(user.id);
      setCustomHabits(habits);
      
      // Calculate total custom habits completed across all days
      let totalCompleted = 0;
      const progressKey = `daily_progress_${user.id}`;
      const storedProgress = localStorage.getItem(progressKey);
      if (storedProgress) {
        const allProgress = JSON.parse(storedProgress);
        const customProgress = allProgress.filter(entry => entry.habit_id.startsWith('custom_'));
        totalCompleted = customProgress.length;
      }
      setTotalCustomHabitsCompleted(totalCompleted);
    } catch (error) {
      console.error('Error loading custom habits stats:', error);
    }
  };

  const currentStreak = getCurrentStreak();
  const totalDays = challengeData?.current_day || 0;
  const challengesCompleted = challengeData?.status === 'completed' ? 1 : 0;

  const stats = [
    { icon: Flame, label: 'Current Streak', value: `${currentStreak} days`, color: 'text-orange-500' },
    { icon: Trophy, label: 'Challenges Completed', value: challengesCompleted.toString(), color: 'text-yellow-500' },
    { icon: Target, label: 'Total Days', value: totalDays.toString(), color: 'text-purple-500' },
    { icon: User, label: 'Custom Habits Created', value: customHabits.length.toString(), color: 'text-cyan-500' },
  ];

  const achievements = [
    { 
      title: 'First Step', 
      description: 'Started your first challenge', 
      earned: !!challengeData, 
      badge: '🌟' 
    },
    { 
      title: 'Week Warrior', 
      description: 'Completed 7 consecutive days', 
      earned: currentStreak >= 7, 
      badge: '🔥' 
    },
    { 
      title: 'Habit Former', 
      description: 'Completed 21 consecutive days', 
      earned: currentStreak >= 21, 
      badge: '💎' 
    },
    { 
      title: 'Challenge Champion', 
      description: 'Completed the full 40-day challenge', 
      earned: challengeData?.status === 'completed', 
      badge: '🏆' 
    },
    { 
      title: 'Customizer', 
      description: 'Created your first custom habit', 
      earned: customHabits.length > 0, 
      badge: '🎯' 
    },
    { 
      title: 'Habit Master', 
      description: 'Created 5 or more custom habits', 
      earned: customHabits.length >= 5, 
      badge: '⭐' 
    },
  ];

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
          <ThemeToggle />
        </motion.div>

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-8"
        >
          <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {user?.user_metadata?.full_name || 'Challenger'}
          </h1>
          <p className="text-slate-400">
            Member since {user?.created_at ? format(new Date(user.created_at), 'MMMM yyyy') : 'Recently'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Profile Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Profile Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">Full Name</Label>
                  <Input
                    value={profileData.name}
                    onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                    disabled={!editing}
                    className="bg-slate-700/50 border-slate-600 text-slate-100 disabled:opacity-60"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Email</Label>
                  <Input
                    value={profileData.email}
                    disabled
                    className="bg-slate-700/50 border-slate-600 text-slate-100 disabled:opacity-60"
                  />
                </div>
                <div className="flex space-x-2">
                  {editing ? (
                    <>
                      <Button
                        onClick={() => setEditing(false)}
                        className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700"
                      >
                        Save Changes
                      </Button>
                      <Button
                        onClick={() => setEditing(false)}
                        variant="outline"
                        className="border-slate-600 text-slate-300 hover:bg-slate-700"
                      >
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <Button
                      onClick={() => setEditing(true)}
                      variant="outline"
                      className="border-slate-600 text-slate-300 hover:bg-slate-700"
                    >
                      Edit Profile
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Your Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {stats.map((stat, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                      <span className="text-slate-300">{stat.label}</span>
                    </div>
                    <span className="text-white font-semibold">{stat.value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border transition-all ${
                      achievement.earned
                        ? 'bg-yellow-900/20 border-yellow-500/30'
                        : 'bg-slate-700/30 border-slate-600'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="text-2xl">{achievement.badge}</div>
                      <div className="flex-1">
                        <h4 className={`font-medium ${achievement.earned ? 'text-yellow-300' : 'text-slate-400'}`}>
                          {achievement.title}
                        </h4>
                        <p className="text-sm text-slate-500">{achievement.description}</p>
                      </div>
                      {achievement.earned && (
                        <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                          <span className="text-xs text-black">✓</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Danger Zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <Card className="bg-red-900/20 border-red-500/30">
            <CardHeader>
              <CardTitle className="text-red-400">Danger Zone</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-400 mb-4">
                Once you sign out, you'll need to sign back in to access your account.
              </p>
              <Button
                onClick={signOut}
                variant="destructive"
                className="bg-red-600 hover:bg-red-700"
              >
                Sign Out
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

