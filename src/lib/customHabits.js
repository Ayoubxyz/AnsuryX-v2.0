// Custom Habits API functions for demo mode
// In production, these would connect to Supabase

export const customHabitsAPI = {
  // Get all custom habits for a user
  async getCustomHabits(userId) {
    try {
      const stored = localStorage.getItem(`custom_habits_${userId}`);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error loading custom habits:', error);
      return [];
    }
  },

  // Create a new custom habit
  async createCustomHabit(userId, habitData) {
    try {
      const habits = await this.getCustomHabits(userId);
      
      // Check for duplicate names
      if (habits.some(habit => habit.name.toLowerCase() === habitData.name.toLowerCase())) {
        throw new Error('A habit with this name already exists');
      }

      const newHabit = {
        id: Date.now().toString(),
        user_id: userId,
        name: habitData.name,
        description: habitData.description || '',
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      habits.push(newHabit);
      localStorage.setItem(`custom_habits_${userId}`, JSON.stringify(habits));
      
      return { success: true, habit: newHabit };
    } catch (error) {
      console.error('Error creating custom habit:', error);
      return { success: false, error: error.message };
    }
  },

  // Update an existing custom habit
  async updateCustomHabit(userId, habitId, updates) {
    try {
      const habits = await this.getCustomHabits(userId);
      const habitIndex = habits.findIndex(habit => habit.id === habitId);
      
      if (habitIndex === -1) {
        throw new Error('Habit not found');
      }

      // Check for duplicate names (excluding current habit)
      if (updates.name && habits.some(habit => 
        habit.id !== habitId && habit.name.toLowerCase() === updates.name.toLowerCase()
      )) {
        throw new Error('A habit with this name already exists');
      }

      habits[habitIndex] = {
        ...habits[habitIndex],
        ...updates,
        updated_at: new Date().toISOString()
      };

      localStorage.setItem(`custom_habits_${userId}`, JSON.stringify(habits));
      
      return { success: true, habit: habits[habitIndex] };
    } catch (error) {
      console.error('Error updating custom habit:', error);
      return { success: false, error: error.message };
    }
  },

  // Delete a custom habit
  async deleteCustomHabit(userId, habitId) {
    try {
      const habits = await this.getCustomHabits(userId);
      const filteredHabits = habits.filter(habit => habit.id !== habitId);
      
      localStorage.setItem(`custom_habits_${userId}`, JSON.stringify(filteredHabits));
      
      // Also remove any progress entries for this habit
      const progressKey = `daily_progress_${userId}`;
      const storedProgress = localStorage.getItem(progressKey);
      if (storedProgress) {
        const progress = JSON.parse(storedProgress);
        const filteredProgress = progress.filter(entry => entry.habit_id !== `custom_${habitId}`);
        localStorage.setItem(progressKey, JSON.stringify(filteredProgress));
      }
      
      return { success: true };
    } catch (error) {
      console.error('Error deleting custom habit:', error);
      return { success: false, error: error.message };
    }
  },

  // Toggle habit active status
  async toggleHabitStatus(userId, habitId) {
    try {
      const habits = await this.getCustomHabits(userId);
      const habitIndex = habits.findIndex(habit => habit.id === habitId);
      
      if (habitIndex === -1) {
        throw new Error('Habit not found');
      }

      habits[habitIndex].is_active = !habits[habitIndex].is_active;
      habits[habitIndex].updated_at = new Date().toISOString();

      localStorage.setItem(`custom_habits_${userId}`, JSON.stringify(habits));
      
      return { success: true, habit: habits[habitIndex] };
    } catch (error) {
      console.error('Error toggling habit status:', error);
      return { success: false, error: error.message };
    }
  }
};

// Progress tracking for custom habits
export const customHabitsProgressAPI = {
  // Get progress for custom habits
  async getCustomHabitsProgress(userId, date) {
    try {
      const progressKey = `daily_progress_${userId}`;
      const stored = localStorage.getItem(progressKey);
      const allProgress = stored ? JSON.parse(stored) : [];
      
      // Filter for custom habits on the specified date
      return allProgress.filter(entry => 
        entry.date === date && entry.habit_id.startsWith('custom_')
      );
    } catch (error) {
      console.error('Error loading custom habits progress:', error);
      return [];
    }
  },

  // Update progress for a custom habit
  async updateCustomHabitProgress(userId, habitId, date, completed) {
    try {
      const progressKey = `daily_progress_${userId}`;
      const stored = localStorage.getItem(progressKey);
      let allProgress = stored ? JSON.parse(stored) : [];
      
      const customHabitId = `custom_${habitId}`;
      const existingIndex = allProgress.findIndex(entry => 
        entry.habit_id === customHabitId && entry.date === date
      );

      if (existingIndex >= 0) {
        if (completed) {
          allProgress[existingIndex].completed = true;
        } else {
          // Remove the entry if uncompleted
          allProgress.splice(existingIndex, 1);
        }
      } else if (completed) {
        // Add new progress entry
        allProgress.push({
          id: Date.now().toString(),
          user_id: userId,
          habit_id: customHabitId,
          date: date,
          completed: true,
          created_at: new Date().toISOString()
        });
      }

      localStorage.setItem(progressKey, JSON.stringify(allProgress));
      return { success: true };
    } catch (error) {
      console.error('Error updating custom habit progress:', error);
      return { success: false, error: error.message };
    }
  }
};

