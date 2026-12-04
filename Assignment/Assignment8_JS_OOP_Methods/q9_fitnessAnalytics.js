// Q9: Fitness App Analytics (filter, reduce, map + Error Handling)
const workoutData = [
  { user: 'A', steps: 8000, calories: 300 },
  { user: 'B', steps: 12000, calories: 500 },
  { user: 'C', steps: 4000, calories: 200 }
];

class FitnessAnalytics {
  constructor(data) {
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error('Dataset cannot be empty.');
    }
    this.data = data;
  }

  getActiveUsers() {
    return this.data.filter((entry) => entry.steps > 7000);
  }

  getAverageCalories() {
    const totalCalories = this.data.reduce((sum, entry) => sum + entry.calories, 0);
    return totalCalories / this.data.length;
  }

  getUserSummary() {
    return this.data.map(
      (entry) => `User ${entry.user} walked ${entry.steps} steps and burned ${entry.calories} calories.`
    );
  }
}

try {
  const analytics = new FitnessAnalytics(workoutData);
  console.log('Active Users (>7000 steps):', analytics.getActiveUsers());
  console.log('Average Calories:', analytics.getAverageCalories().toFixed(2));
  console.log('User Summaries:', analytics.getUserSummary());
} catch (error) {
  console.error('Analytics Error:', error.message);
}
