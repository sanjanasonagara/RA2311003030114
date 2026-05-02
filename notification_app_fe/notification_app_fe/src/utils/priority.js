// Weight: Placement=3, Result=2, Event=1
const WEIGHTS = { Placement: 3, Result: 2, Event: 1 };

export const getPriorityNotifications = (notifications, n = 10) => {
  return [...notifications]
    .sort((a, b) => {
      const weightDiff = (WEIGHTS[b.Type] || 0) - (WEIGHTS[a.Type] || 0);
      if (weightDiff !== 0) return weightDiff;
      return new Date(b.Timestamp) - new Date(a.Timestamp); // recency
    })
    .slice(0, n);
};