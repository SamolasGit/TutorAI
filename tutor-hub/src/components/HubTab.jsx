import React from "react";

export default function HubTab() {
  const streak = 5;
  const stats = {
    quizzesCompleted: 12,
    notesWritten: 8,
    upcomingPractice: 2,
    topicsMastered: 7,
    accuracy: "85%",
    timeSpent: "2h 15m",
  };

  const recentActivity = [
    "Answered 'Physics Question #12'",
    "Added a note to 'Math Chapter 3'",
    "Completed 'Spanish Vocabulary Challenge'",
  ];

  const weeklyGoals = [
    "Finish 10 Questions",
    "Review 3 Topics",
    "Write 2 Notes",
    "Maintain Streak",
  ];

  const tipOfTheDay = "Try answering questions before reviewing notes — testing yourself improves memory retention!";

  const quickLinks = [
    { icon: "📄", label: "Recent Questions" },
    { icon: "⭐", label: "Favorites" },
    { icon: "📝", label: "Notes" },
    { icon: "📅", label: "Calendar" },
    { icon: "🎯", label: "Challenges" },
  ];

  return (
    <div className="hub-tab">
      <h2>Welcome to Tutor Hub!</h2>

      {/* Streak */}
      <div className="streak">
        <h3>🔥 Current Streak</h3>
        <p>{streak} days in a row</p>
        <div className="streak-bar">
          <div className="streak-progress" style={{ width: `${(streak / 10) * 100}%` }}></div>
        </div>
      </div>

      {/* Statistics */}
      <div className="hub-section">
        <h3>📊 Statistics</h3>
        <div className="stats">
          <div className="stat-card">
            <h4>{stats.quizzesCompleted}</h4>
            <p>Quizzes Completed</p>
          </div>
          <div className="stat-card">
            <h4>{stats.notesWritten}</h4>
            <p>Notes Written</p>
          </div>
          <div className="stat-card">
            <h4>{stats.upcomingPractice}</h4>
            <p>Upcoming Practices</p>
          </div>
          <div className="stat-card">
            <h4>{stats.topicsMastered}</h4>
            <p>Topics Mastered</p>
          </div>
          <div className="stat-card">
            <h4>{stats.accuracy}</h4>
            <p>Accuracy</p>
          </div>
          <div className="stat-card">
            <h4>{stats.timeSpent}</h4>
            <p>Time Spent Learning</p>
          </div>
        </div>
      </div>

      {/* Quick Links */}
      <div className="hub-section">
        <h3>Quick Tools</h3>
        <div className="quick-links">
          {quickLinks.map((link) => (
            <div key={link.label} className="link-card">
              <span className="link-icon">{link.icon}</span>
              <p>{link.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
